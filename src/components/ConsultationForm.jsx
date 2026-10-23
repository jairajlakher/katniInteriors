import React, { useState } from 'react';
import {
  ShieldCheck,
  Home,
  Star,
  ChevronDown,
  Check,
  CheckCircle,
  ArrowLeft,
  X,
} from 'lucide-react';
import content from '../data/content.json';

const defaultFormCard = {
  title: 'Start your home journey',
  subtitle:
    'Share your preferences to schedule a free 3D design consultation with our experts',
  step: '1/2',
  trustPills: [
    { text: '5-Year warranty' },
    { text: '10+ homes' },
    { text: '4.9 rating' },
  ],
  namePlaceholder: 'Name',
  phoneLabel: 'Phone Number',
  countryFlag: '🇮🇳',
  countryCode: '+91',
  whatsAppOptIn: 'Send me updates on WhatsApp',
  cityPlaceholder: 'Select City',
  cities: [
    'Indore',
    'Bhopal',
    'Chhatarpur',
    'Sagar',
    'Vidisha',
  ],
  nextButtonText: 'GET FREE ESTIMATE',
  step2Title: 'Tell us about your home',
  step2Subtitle: 'Select your property type and estimated budget',
  propertyTypes: [
    'Cafe',
    'Clinic',
    'Shop',
    '1 BHK',
    '2 BHK',
    '3 BHK',
    '4 BHK+',
    'Villa / Independent House',
  ],
  budgetRanges: ['₹3L - ₹5L', '₹5L - ₹10L', '₹10L - ₹20L', '₹20L+'],
  submitButtonText: 'SUBMIT CONSULTATION',
  disclaimer: 'By submitting this form, you agree to the',
  privacyPolicy: 'privacy policy',
  termsAndConditions: 'terms and conditions',
  successTitle: "You're all set!",
  successMessage:
    'Thanks {name}! Your free design consultation is confirmed. Our expert designer will call you shortly.',
};

export default function ConsultationForm({ isModal = false, onClose }) {
  const formCard = content?.hero?.formCard || defaultFormCard;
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
    propertyType: propertyTypes[3] || '2 BHK',
    budget: budgetRanges[1] || '₹5L - ₹10L',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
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
        propertyType: propertyTypes[3] || '2 BHK',
        budget: budgetRanges[1] || '₹5L - ₹10L',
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
          <h3>{formCard.successTitle || "You're all set!"}</h3>
          <p>
            {(formCard.successMessage || defaultFormCard.successMessage)
              .replace('{name}', formData.name || 'there')
              .replace('{phone}', formData.phone || '')}
          </p>
          <button
            type="button"
            className="liv-btn-next"
            onClick={handleReset}
          >
            {isModal ? 'Done' : 'Book Another Consultation'}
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
                <Home size={13} className="pill-icon" />
                <span>{trustPills[1]?.text || '10+ homes'}</span>
              </div>
              <div className="liv-trust-pill">
                <Star size={13} className="pill-icon star-icon" />
                <span>{trustPills[2]?.text || '4.9 rating'}</span>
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
                  placeholder={formCard.namePlaceholder || 'Name'}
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
                      {formCard.phoneLabel || 'Phone Number'}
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
                  {formCard.whatsAppOptIn || 'Send me updates on WhatsApp'}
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
                      {formCard.cityPlaceholder || 'Select City'}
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
                <label className="liv-group-label">Property Type</label>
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

              <button type="submit" className="liv-btn-next">
                {formCard.submitButtonText || 'SUBMIT CONSULTATION'}
              </button>

              <button
                type="button"
                className="liv-back-link"
                onClick={() => setStep(1)}
              >
                <ArrowLeft size={14} /> Back to details
              </button>
            </form>
          )}

          {/* Disclaimer */}
          <p className="liv-disclaimer">
            {formCard.disclaimer || 'By submitting this form, you agree to the'}{' '}
            <a href="#privacy">
              {formCard.privacyPolicy || 'privacy policy'}
            </a>{' '}
            &amp;{' '}
            <a href="#terms">
              {formCard.termsAndConditions || 'terms and conditions'}
            </a>
          </p>
        </>
      )}
    </div>
  );
}
