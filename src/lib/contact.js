import content from '@/data/content.json';

export function getContactPhone() {
  return (
    process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ||
    content.footer.contact.phone
  );
}

export function getWhatsAppDigits() {
  return getContactPhone().replace(/\D/g, '');
}
