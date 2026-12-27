import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getLeadRepository } from '@/lib/db';

const PHONE_REGEX = /^[6-9]\d{9}$/;

function cleanText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function cleanOptional(value, maxLen) {
  const trimmed = cleanText(value, maxLen);
  return trimmed || null;
}

function isAuthorizedAdmin(request) {
  const expectedKey = (process.env.ADMIN_API_KEY || '').trim();
  if (!expectedKey) {
    return { ok: false, status: 503, error: 'Admin access is not configured.' };
  }

  const headerKey = (request.headers.get('x-api-key') || '').trim();
  const authHeader = (request.headers.get('authorization') || '').trim();
  const bearerKey = authHeader.toLowerCase().startsWith('bearer ')
    ? authHeader.slice(7).trim()
    : '';
  const providedKey = headerKey || bearerKey;

  if (!providedKey) {
    return { ok: false, status: 401, error: 'Unauthorized.' };
  }

  const a = Buffer.from(providedKey);
  const b = Buffer.from(expectedKey);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, status: 401, error: 'Unauthorized.' };
  }

  return { ok: true };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const name = cleanText(body?.name, 120);
  const phone = cleanText(body?.phone, 20).replace(/\D/g, '');
  const whatsAppOptIn = Boolean(body?.whatsAppOptIn);
  const city = cleanText(body?.city, 80);
  const propertyType = cleanText(body?.propertyType, 80);
  const budget = cleanText(body?.budget, 60);
  const rawServices = Array.isArray(body?.services) ? body.services : [];
  const services = rawServices
    .map((s) => cleanText(s, 60))
    .filter(Boolean)
    .slice(0, 10);

  if (!name) {
    return NextResponse.json(
      { ok: false, error: 'Please enter your name.' },
      { status: 400 }
    );
  }
  if (!PHONE_REGEX.test(phone)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid 10-digit phone number.' },
      { status: 400 }
    );
  }
  if (!city) {
    return NextResponse.json(
      { ok: false, error: 'Please select your city.' },
      { status: 400 }
    );
  }
  if (services.length === 0) {
    return NextResponse.json(
      { ok: false, error: 'Please select at least one design service.' },
      { status: 400 }
    );
  }
  if (!propertyType || !budget) {
    return NextResponse.json(
      { ok: false, error: 'Please select your space type and budget.' },
      { status: 400 }
    );
  }

  try {
    const repo = await getLeadRepository();
    const lead = repo.create({
      name,
      phone,
      whatsAppOptIn,
      city,
      services,
      propertyType,
      budget,
      requirements: cleanOptional(body?.requirements, 1000),
      // Ad & campaign attribution tags (saved as null when the visitor arrives directly)
      utmSource: cleanOptional(body?.attribution?.utm_source, 120), // Traffic source, e.g. facebook, instagram, google
      utmMedium: cleanOptional(body?.attribution?.utm_medium, 120), // Channel/type, e.g. paid_ad, reel, story, bio_link
      utmCampaign: cleanOptional(body?.attribution?.utm_campaign, 160), // Campaign name, e.g. indore_kitchen_dec
      utmContent: cleanOptional(body?.attribution?.utm_content, 160), // Specific ad creative/variant, e.g. reel_v1
      utmTerm: cleanOptional(body?.attribution?.utm_term, 160), // Target audience or keyword, e.g. 3bhk_owners
      fbclid: cleanOptional(body?.attribution?.fbclid, 255), // Meta Click ID appended automatically to FB/IG ad clicks
      pageUrl: cleanOptional(body?.attribution?.page_url, 1000), // Full landing page URL where the lead submitted the form
    });

    const saved = await repo.save(lead);

    return NextResponse.json(
      { ok: true, id: saved.id, createdAt: saved.createdAt },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/leads] TypeORM error:', err?.message || err);
    return NextResponse.json(
      {
        ok: false,
        error:
          'We could not save your request right now. Please tap WhatsApp below to reach us instantly.',
      },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  const auth = isAuthorizedAdmin(request);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  const { searchParams } = new URL(request.url);
  const parsedLimit = Number.parseInt(searchParams.get('limit') || '50', 10);
  const limit = Number.isFinite(parsedLimit)
    ? Math.min(Math.max(parsedLimit, 1), 200)
    : 50;
  const city = cleanOptional(searchParams.get('city'), 80);

  try {
    const repo = await getLeadRepository();
    const qb = repo
      .createQueryBuilder('lead')
      .orderBy('lead.createdAt', 'DESC')
      .take(limit);

    if (city) {
      qb.where('LOWER(lead.city) = LOWER(:city)', { city });
    }

    const leads = await qb.getMany();
    return NextResponse.json({ ok: true, count: leads.length, leads });
  } catch (err) {
    console.error('[GET /api/leads] TypeORM error:', err?.message || err);
    return NextResponse.json(
      { ok: false, error: 'Failed to load leads.' },
      { status: 500 }
    );
  }
}
