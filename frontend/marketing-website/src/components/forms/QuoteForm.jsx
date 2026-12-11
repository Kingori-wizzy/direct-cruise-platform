import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MagneticButton from '../ui/MagneticButton';
import { submitLead } from '../../services/api';
import { trackEvent, AnalyticsEvents } from '../../utils/analytics';
import './QuoteForm.css';

const initial = {
  fullName: '',
  email: '',
  phone: '',
  travelDate: '',
  passengers: 2,
  cabinClass: 'balcony',
  paymentPreference: 'flexible',
  specialRequests: '',
};

export default function QuoteForm({
  packageName = '',
  packagePrice = '',
  productType = 'general',
  cabinOptions,
  onSuccess,
  submitLabel = 'Request quote',
  showInstallmentOption = false,
  dateLabel = 'Travel date *',
  quantityLabel = 'Travellers',
  preferenceLabel = 'Preferred cabin / class',
  notesPlaceholder = 'Dietary needs, mobility assistance, celebrations, connecting flights…',
  confirmNote = 'You will receive confirmation guidance within 24–48 hours. This is a quote request, not an instant booking.',
}) {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const cabins = cabinOptions || [
    { value: 'interior', label: 'Interior' },
    { value: 'oceanview', label: 'Ocean View' },
    { value: 'balcony', label: 'Balcony' },
    { value: 'suite', label: 'Suite' },
    { value: 'economy', label: 'Economy (flights)' },
    { value: 'premium', label: 'Premium (flights)' },
    { value: 'business', label: 'Business (flights)' },
  ];

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'A valid email is required';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) next.phone = 'A valid phone is required';
    if (!form.travelDate) next.travelDate = 'Travel date is required';
    if (!form.passengers || Number(form.passengers) < 1) next.passengers = 'At least 1 traveller';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      if (!prev.fullName && !prev.email && name === 'fullName') {
        trackEvent(AnalyticsEvents.QUOTE_START, { productType, packageName });
      }
      return { ...prev, [name]: value };
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    trackEvent(AnalyticsEvents.QUOTE_SUBMIT, { productType, packageName });
    try {
      const payload = {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        packageName: packageName || `${productType} enquiry`,
        packagePrice: packagePrice || 'Contact for pricing',
        travelDate: form.travelDate,
        passengers: Number(form.passengers),
        cabinClass: form.cabinClass,
        specialRequests: [
          `[${productType}]`,
          `Cabin/class: ${form.cabinClass}.`,
          showInstallmentOption ? `Payment preference: ${form.paymentPreference}.` : '',
          form.specialRequests || '',
        ]
          .filter(Boolean)
          .join(' ')
          .trim(),
      };
      const result = await submitLead(payload);
      if (onSuccess) onSuccess(result);
      navigate('/booking-confirmation', {
        state: {
          leadId: result.leadId,
          packageName: payload.packageName,
          email: payload.email,
        },
      });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Unable to submit right now. Please try again or email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="nq-quote-form" onSubmit={onSubmit} noValidate>
      {packageName ? (
        <div className="nq-quote-form__summary">
          <p className="section__eyebrow">Selected</p>
          <h3>{packageName}</h3>
          {packagePrice ? <p className="nq-quote-form__price">{packagePrice}</p> : null}
        </div>
      ) : null}

      {serverError ? <div className="alert alert-error">{serverError}</div> : null}

      <div className="nq-quote-form__grid">
        <div>
          <label htmlFor="fullName">Full name *</label>
          <input id="fullName" name="fullName" className="form-input" value={form.fullName} onChange={onChange} />
          {errors.fullName ? <p className="nq-field-error">{errors.fullName}</p> : null}
        </div>
        <div>
          <label htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" className="form-input" value={form.email} onChange={onChange} />
          {errors.email ? <p className="nq-field-error">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="phone">Phone *</label>
          <input id="phone" name="phone" type="tel" className="form-input" value={form.phone} onChange={onChange} />
          {errors.phone ? <p className="nq-field-error">{errors.phone}</p> : null}
        </div>
        <div>
          <label htmlFor="travelDate">{dateLabel}</label>
          <input id="travelDate" name="travelDate" type="date" className="form-input" value={form.travelDate} onChange={onChange} />
          {errors.travelDate ? <p className="nq-field-error">{errors.travelDate}</p> : null}
        </div>
        <div>
          <label htmlFor="passengers">{quantityLabel}</label>
          <input id="passengers" name="passengers" type="number" min="1" max="500" className="form-input" value={form.passengers} onChange={onChange} />
          {errors.passengers ? <p className="nq-field-error">{errors.passengers}</p> : null}
        </div>
        <div>
          <label htmlFor="cabinClass">{preferenceLabel}</label>
          <select id="cabinClass" name="cabinClass" className="form-input" value={form.cabinClass} onChange={onChange}>
            {cabins.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        {showInstallmentOption ? (
          <div>
            <label htmlFor="paymentPreference">Payment preference</label>
            <select
              id="paymentPreference"
              name="paymentPreference"
              className="form-input"
              value={form.paymentPreference}
              onChange={onChange}
            >
              <option value="flexible">3-month installment plan</option>
              <option value="full">Pay in full (when confirmed)</option>
              <option value="discuss">Discuss options with advisor</option>
            </select>
          </div>
        ) : null}
      </div>

      <div>
        <label htmlFor="specialRequests">Special requests</label>
        <textarea
          id="specialRequests"
          name="specialRequests"
          className="form-input"
          rows="4"
          placeholder={notesPlaceholder}
          value={form.specialRequests}
          onChange={onChange}
        />
      </div>

      <MagneticButton type="submit" variant="primary" disabled={submitting}>
        {submitting ? 'Submitting…' : submitLabel}
      </MagneticButton>
      <p className="nq-quote-form__note">{confirmNote}</p>
    </form>
  );
}
