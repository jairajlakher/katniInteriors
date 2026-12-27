'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Sparkles,
  BadgeCheck,
  ChevronDown,
  Check,
  CheckCircle,
  ArrowLeft,
  MessageCircle,
  X,
} from 'lucide-react';
import content from '../data/content.json';

const defaultFormCard = {
  title: 'Get your free quote in 60 sec',
  subtitle:
    'Share your details for a free 3D concept & realistic cost estimate.',
  step: '1/2',
  trustPills: [
    { text: '5-Year warranty' },
    { text: 'Free 3D concept' },
    { text: 'No hidden costs' },
  ],
  namePlaceholder: 'Your full name',
  phoneLabel: 'WhatsApp / Mobile Number',
  countryFlag: '🇮🇳',
  countryCode: '+91',
  whatsAppOptIn: 'Send my cost estimate on WhatsApp',
  cityPlaceholder: 'Select your city',
  cities: ['Indore', 'Bhopal', 'Chhatarpur', 'Sagar', 'Vidisha'],
  nextButtonText: 'GET FREE ESTIMATE',
  step2Title: 'Tell us about your space',
  step2Subtitle: 'Pick what you need so our designer prepares the right plan.',
  serviceOptionsLabel: 'What do you need?',
  serviceOptionsHint: '(Select one or more)',
  serviceOptions: [
    '2D Design',
    '3D Design',
    'Design Consultation',
    'Modular Kitchen',
    'Wardrobe & Storage',
    'Full Home Interior',
    'Renovation',
    'Turnkey Execution',
  ],
  propertyTypes: [
    '1 BHK',
    '2 BHK',
    '3 BHK',
    '4 BHK+',
    'Villa / Independent House',
    'Duplex / Penthouse',
    'Cafe',
    'Clinic',
    'Shop',
    'Office',
    'Showroom',
    'Salon / Studio',
  ],
  budgetRanges: [
    '₹5,000 - ₹10,000',
    '₹10,000 - ₹15,000',
    '₹15,000 - ₹25,000',
    '₹25,000 - ₹50,000',
    '₹50K - ₹3L',
    '₹3L - ₹5L',
    '₹5L - ₹10L',
    '₹10L - ₹20L',
    '₹20L+',
  ],
  requirementsLabel: 'Your requirement (optional)',
  requirementsPlaceholder:
    'e.g. L-shape modular kitchen + 2 wardrobes, living room TV unit & false ceiling, or cafe layout...',
  submitButtonText: 'BOOK FREE CONSULTATION',
  reassurance: '100% free · No spam calls · Direct designer callback',
  disclaimer: 'By submitting, you agree to our',
  privacyPolicy: 'privacy policy',
  termsAndConditions: 'terms and conditions',
  successTitle: "You're booked, {name}!",
  successMessage:
    "We've got your {services} request for a {propertyType} in {city} ({budget}). Our designer will reach out shortly — or tap below to fast-track your quote on WhatsApp.",
  whatsAppCtaText: 'Chat on WhatsApp Now',
};

export default function ConsultationForm({ isModal = false, onClose }) {
  const formCard = content?.hero?.formCard || defaultFormCard;
  const serviceOptions =
    formCard?.serviceOptions || defaultFormCard.serviceOptions;
  const propertyTypes =
    formCard?.propertyTypes || defaultFormCard.propertyTypes;
  const budgetRanges =
    formCard?.budgetRanges || defaultFormCard.budgetRanges;
  const cities = formCard?.cities || defaultFormCard.cities;
  const trustPills = formCard?.trustPills || defaultFormCard.trustPills;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsAppOptIn: true,
    city: '',
    services: [serviceOptions[2] || 'Design Consultation'],
    propertyType: propertyTypes[1] || '2 BHK',
    budget: budgetRanges[6] || '₹5L - ₹10L',
    requirements: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});

  const toggleService = (option) => {
    setFormData((prev) => {
      const exists = prev.services.includes(option);
      const next = exists
        ? prev.services.filter((s) => s !== option)
        : [...prev.services, option];
      return { ...prev, services: next };
    });
    if (errors.services) setErrors({ ...errors, services: '' });
  };

  const validateStep1 = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.phone.trim()) {
      errs.phone = 'Please enter your phone number';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim().replace(/\D/g, ''))) {
      errs.phone = 'Please enter a valid 10-digit number';
    }
    if (!formData.city) errs.city = 'Please select your city';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const readAttribution = () => {
    if (typeof window === 'undefined') return {};
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
      utm_term: params.get('utm_term') || '',
      fbclid: params.get('fbclid') || '',
      page_url: window.location.href,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.services.length) {
      setErrors({ ...errors, services: 'Please pick at least one option' });
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          whatsAppOptIn: formData.whatsAppOptIn,
          city: formData.city,
          services: formData.services,
          propertyType: formData.propertyType,
          budget: formData.budget,
          requirements: formData.requirements.trim(),
          attribution: readAttribution(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data?.ok) {
        setSubmitError(
          data?.error ||
            'Could not save your request right now. Please tap WhatsApp below to connect directly.'
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Network error while saving your request. Please try again or tap WhatsApp below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedServicesText =
    formData.services.join(', ') || 'Design Consultation';

  const handleWhatsAppHandoff = () => {
    const rawPhone = content?.floatingWidgets?.whatsAppPhone || '+919000000000';
    const waNumber = rawPhone.replace(/\D/g, '');
    const msg = [
      'Hi Archiage Interiors, I just requested a free quote.',
      `Name: ${formData.name}`,
      `City: ${formData.city}`,
      `Looking for: ${selectedServicesText}`,
      `Space: ${formData.propertyType}`,
      `Budget: ${formData.budget}`,
      formData.requirements.trim()
        ? `Requirement: ${formData.requirements.trim()}`
        : null,
      `Phone: ${formData.phone}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const formatTemplate = (template) =>
    template
      .replace('{name}', formData.name || 'there')
      .replace('{phone}', formData.phone || '')
      .replace('{city}', formData.city || 'your city')
      .replace('{services}', selectedServicesText)
      .replace('{propertyType}', formData.propertyType || 'space')
      .replace('{budget}', formData.budget || '');

  const handleReset = () => {
    setSubmitted(false);
    setSubmitting(false);
    setSubmitError('');
    setStep(1);
    setErrors({});
    if (isModal && onClose) {
      onClose();
    } else {
      setFormData({
        name: '',
        phone: '',
        whatsAppOptIn: true,
        city: '',
        services: [serviceOptions[2] || 'Design Consultation'],
        propertyType: propertyTypes[1] || '2 BHK',
        budget: budgetRanges[6] || '₹5L - ₹10L',
        requirements: '',
      });
    }
  };

  return (
    <div className={`liv-card ${isModal ? 'modal-card' : ''}`}>
      {isModal && onClose && (
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>
      )}

      {submitted ? (
        <div className="liv-success-state">
          <CheckCircle className="liv-success-icon" size={54} />
          <h3>
            {formatTemplate(formCard.successTitle || defaultFormCard.successTitle)}
          </h3>
          <p>
            {formatTemplate(
              formCard.successMessage || defaultFormCard.successMessage
            )}
          </p>
          <button
            type="button"
            className="liv-btn-whatsapp"
            onClick={handleWhatsAppHandoff}
          >
            <MessageCircle size={18} />
            {formCard.whatsAppCtaText || defaultFormCard.whatsAppCtaText}
          </button>
          <button
            type="button"
            className="liv-btn-secondary"
            onClick={handleReset}
          >
            {isModal ? 'Done' : 'Submit Another Inquiry'}
          </button>
        </div>
      ) : (
        <>
          {/* Header */}
          <div className={`liv-card-header ${isModal ? 'modal-header' : ''}`}>
            <div className="liv-card-titles">
              <h2>
                {step === 1
                  ? formCard.title || defaultFormCard.title
                  : formCard.step2Title || defaultFormCard.step2Title}
              </h2>
              <p>
                {step === 1
                  ? formCard.subtitle || defaultFormCard.subtitle
                  : formCard.step2Subtitle || defaultFormCard.step2Subtitle}
              </p>
            </div>
            <div className="liv-step-badge">
              <span className="step-curr">{step}</span>
              <span className="step-div">/</span>
              <span className="step-tot">2</span>
            </div>
          </div>

          {/* Trust Badges Strip */}
          {step === 1 && (
            <div className="liv-trust-pills">
              <div className="liv-trust-pill">
                <ShieldCheck size={13} className="pill-icon" />
                <span>{trustPills[0]?.text || '5-Year warranty'}</span>
              </div>
              <div className="liv-trust-pill">
                <Sparkles size={13} className="pill-icon star-icon" />
                <span>{trustPills[1]?.text || 'Free 3D concept'}</span>
              </div>
              <div className="liv-trust-pill">
                <BadgeCheck size={13} className="pill-icon check-icon" />
                <span>{trustPills[2]?.text || 'No hidden costs'}</span>
              </div>
            </div>
          )}

          {/* Step 1 Form */}
          {step === 1 && (
            <form onSubmit={handleNext} className="liv-form" noValidate>
              <div className="liv-field-group">
                <input
                  type="text"
                  className={`liv-input ${errors.name ? 'is-error' : ''}`}
                  placeholder={formCard.namePlaceholder || 'Your full name'}
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                />
                {errors.name && (
                  <span className="liv-error-text">{errors.name}</span>
                )}
              </div>

              <div className="liv-field-group">
                <div
                  className={`liv-phone-wrap ${
                    errors.phone ? 'is-error' : ''
                  }`}
                >
                  <div className="liv-country-flag">
                    <span>{formCard.countryFlag || '🇮🇳'}</span>
                    <ChevronDown size={14} className="flag-chevron" />
                  </div>
                  <div className="liv-phone-input-wrap">
                    <label className="liv-phone-label">
                      {formCard.phoneLabel || 'WhatsApp / Mobile Number'}
                    </label>
                    <input
                      type="tel"
                      className="liv-phone-input"
                      value={formData.phone}
                      onChange={(e) => {
                        const val = e.target.value
                          .replace(/\D/g, '')
                          .slice(0, 10);
                        setFormData({ ...formData, phone: val });
                        if (errors.phone)
                          setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="Enter 10-digit number"
                    />
                  </div>
                </div>
                {errors.phone && (
                  <span className="liv-error-text">{errors.phone}</span>
                )}
              </div>

              <label className="liv-checkbox-wrap">
                <input
                  type="checkbox"
                  checked={formData.whatsAppOptIn}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      whatsAppOptIn: e.target.checked,
                    })
                  }
                />
                <span className="liv-custom-checkbox">
                  {formData.whatsAppOptIn && <Check size={12} />}
                </span>
                <span className="liv-checkbox-label">
                  {formCard.whatsAppOptIn || 'Send my cost estimate on WhatsApp'}
                </span>
              </label>

              <div className="liv-field-group">
                <div
                  className={`liv-select-wrap ${
                    errors.city ? 'is-error' : ''
                  }`}
                >
                  <select
                    className="liv-select"
                    value={formData.city}
                    onChange={(e) => {
                      setFormData({ ...formData, city: e.target.value });
                      if (errors.city) setErrors({ ...errors, city: '' });
                    }}
                  >
                    <option value="" disabled>
                      {formCard.cityPlaceholder || 'Select your city'}
                    </option>
                    {cities.map((c, idx) => (
                      <option key={idx} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="liv-select-icon" />
                </div>
                {errors.city && (
                  <span className="liv-error-text">{errors.city}</span>
                )}
              </div>

              <button type="submit" className="liv-btn-next">
                {formCard.nextButtonText || 'GET FREE ESTIMATE'}
              </button>
            </form>
          )}

          {/* Step 2 Form */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="liv-form">
              <div className="liv-step2-group">
                <label className="liv-group-label">
                  {formCard.serviceOptionsLabel || 'What do you need?'}{' '}
                  <span className="liv-label-hint">
                    {formCard.serviceOptionsHint || '(Select one or more)'}
                  </span>
                </label>
                <div className="liv-pill-grid">
                  {serviceOptions.map((opt, idx) => (
                    <button
                      type="button"
                      key={idx}
                      aria-pressed={formData.services.includes(opt)}
                      className={`liv-choice-pill ${
                        formData.services.includes(opt) ? 'selected' : ''
                      }`}
                      onClick={() => toggleService(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {errors.services && (
                  <span className="liv-error-text">{errors.services}</span>
                )}
              </div>

              <div className="liv-step2-group">
                <label className="liv-group-label">Property / Space Type</label>
                <div className="liv-pill-grid">
                  {propertyTypes.map((pt, idx) => (
                    <button
                      type="button"
                      key={idx}
                      className={`liv-choice-pill ${
                        formData.propertyType === pt ? 'selected' : ''
                      }`}
                      onClick={() =>
                        setFormData({ ...formData, propertyType: pt })
                      }
                    >
                      {pt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="liv-step2-group">
                <label className="liv-group-label">Estimated Budget</label>
                <div className="liv-pill-grid">
                  {budgetRanges.map((b, idx) => (
                    <button
                      type="button"
                      key={idx}
                      className={`liv-choice-pill ${
                        formData.budget === b ? 'selected' : ''
                      }`}
                      onClick={() =>
                        setFormData({ ...formData, budget: b })
                      }
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div className="liv-step2-group">
                <label
                  htmlFor="lead-requirements"
                  className="liv-group-label"
                >
                  {formCard.requirementsLabel ||
                    defaultFormCard.requirementsLabel}
                </label>
                <textarea
                  id="lead-requirements"
                  className="liv-input liv-textarea"
                  rows={3}
                  maxLength={1000}
                  placeholder={
                    formCard.requirementsPlaceholder ||
                    defaultFormCard.requirementsPlaceholder
                  }
                  value={formData.requirements}
                  onChange={(e) =>
                    setFormData({ ...formData, requirements: e.target.value })
                  }
                />
              </div>

              {submitError && (
                <div className="liv-submit-error" role="alert">
                  <p>{submitError}</p>
                  <button
                    type="button"
                    className="liv-btn-whatsapp"
                    onClick={handleWhatsAppHandoff}
                  >
                    <MessageCircle size={16} />
                    {formCard.whatsAppCtaText || defaultFormCard.whatsAppCtaText}
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="liv-btn-next"
                disabled={submitting}
              >
                {submitting
                  ? 'SAVING REQUEST...'
                  : formCard.submitButtonText || 'BOOK FREE CONSULTATION'}
              </button>

              <button
                type="button"
                className="liv-back-link"
                onClick={() => {
                  setSubmitError('');
                  setStep(1);
                }}
                disabled={submitting}
              >
                <ArrowLeft size={14} /> Back to details
              </button>
            </form>
          )}

          {/* Reassurance & Disclaimer */}
          {formCard.reassurance && (
            <p className="liv-reassurance">{formCard.reassurance}</p>
          )}
          <p className="liv-disclaimer">
            {formCard.disclaimer || 'By submitting, you agree to our'}{' '}
            <Link href="/privacy">
              {formCard.privacyPolicy || 'privacy policy'}
            </Link>{' '}
            &amp;{' '}
            <Link href="/terms">
              {formCard.termsAndConditions || 'terms and conditions'}
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
