import { useState, type FormEvent } from 'react';
import { Check, Mail, MapPin, Phone, User } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  const phoneDigits = form.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  return errors;
}

export function Enquire() {
  const { activeProperty: property } = usePortfolio();
  const [sent, setSent] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const update =
    (key: keyof FormState) =>
    (e: { target: { value: string } }) => {
      const value = e.target.value;
      setForm((f) => ({ ...f, [key]: value }));
      if (errors[key]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
      }
    };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSent(true);
  };

  const inputCls =
    'w-full border-b border-bone/25 bg-transparent py-3 text-bone placeholder:text-bone/55 focus:border-accent-light focus:outline-none transition-colors';

  const firstName = property.agent.name.split(' ')[0];

  return (
    <section id="enquire" className="bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-accent">
              Private Enquiries · {property.name}
            </span>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-ink sm:text-5xl">
              Arrange a private viewing.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-stone-600">
              Viewings for <span className="text-ink">{property.name}</span> are held by appointment
              only. Share your details and {firstName} will personally coordinate a time that suits
              you.
            </p>

            <div className="mt-12 flex items-center gap-5">
              {avatarFailed ? (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-sand text-ink">
                  <User size={28} strokeWidth={1.25} />
                </div>
              ) : (
                <img
                  src={property.agent.photo}
                  alt={property.agent.name}
                  onError={() => setAvatarFailed(true)}
                  className="h-24 w-24 shrink-0 rounded-full object-cover object-top ring-1 ring-ink/15"
                />
              )}
              <div>
                <p className="font-display text-2xl font-light text-ink">{property.agent.name}</p>
                <p className="text-sm text-stone-600">{property.agent.title}</p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-stone-500">
                  {property.agent.license}
                </p>
              </div>
            </div>

            <div className="mt-10 space-y-4 text-sm">
              <a
                href={`tel:${property.agent.phone}`}
                className="flex items-center gap-3 text-ink/85 transition-colors hover:text-accent"
              >
                <Phone size={16} className="shrink-0 text-accent" />
                <span>{property.agent.phone}</span>
              </a>
              <a
                href={`mailto:${property.agent.email}`}
                className="flex items-center gap-3 text-ink/85 transition-colors hover:text-accent"
              >
                <Mail size={16} className="shrink-0 text-accent" />
                <span>{property.agent.email}</span>
              </a>
              <p className="flex items-center gap-3 text-ink/85">
                <MapPin size={16} className="shrink-0 text-accent" />
                <span>{property.fullAddress}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="bg-ink p-8 sm:p-12">
            {sent ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full min-h-[420px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center border border-accent-light/60">
                  <Check size={28} className="text-accent-light" />
                </div>
                <h3 className="mt-8 font-display text-3xl font-light text-bone">
                  Request received
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/75">
                  Thank you, {form.name.trim()}. {firstName} at {property.agency} will contact you
                  at <span className="text-bone">{form.email.trim()}</span> regarding{' '}
                  <span className="text-bone">{property.name}</span>
                  {form.date ? (
                    <>
                      {' '}
                      for your preferred date of <span className="text-bone">{form.date}</span>
                    </>
                  ) : null}
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setForm(INITIAL_FORM);
                    setErrors({});
                  }}
                  className="mt-10 border border-bone/40 px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-bone transition-colors hover:bg-bone hover:text-ink"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-name" className="sr-only">
                      Full name
                    </label>
                    <input
                      id="enq-name"
                      required
                      placeholder="Full name"
                      value={form.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      className={inputCls}
                    />
                    {errors.name && (
                      <p className="mt-2 text-xs text-accent-light">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="enq-phone" className="sr-only">
                      Phone number
                    </label>
                    <input
                      id="enq-phone"
                      required
                      type="tel"
                      placeholder="Phone"
                      value={form.phone}
                      onChange={update('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      className={inputCls}
                    />
                    {errors.phone && (
                      <p className="mt-2 text-xs text-accent-light">{errors.phone}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="enq-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="enq-email"
                    required
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={update('email')}
                    aria-invalid={Boolean(errors.email)}
                    className={inputCls}
                  />
                  {errors.email && (
                    <p className="mt-2 text-xs text-accent-light">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="enq-date"
                    className="text-xs uppercase tracking-[0.2em] text-bone/70"
                  >
                    Preferred date (optional)
                  </label>
                  <input
                    id="enq-date"
                    type="date"
                    value={form.date}
                    onChange={update('date')}
                    className={`${inputCls} mt-1 [color-scheme:dark]`}
                  />
                </div>
                <div>
                  <label htmlFor="enq-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="enq-message"
                    rows={3}
                    placeholder="Message (optional)"
                    value={form.message}
                    onChange={update('message')}
                    className={`${inputCls} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="group relative w-full overflow-hidden bg-bone py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-transform duration-150 ease-lux active:scale-[0.98]"
                >
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                    Request a Viewing
                  </span>
                  <span className="absolute inset-0 z-0 -translate-x-full bg-accent-light transition-transform duration-300 ease-lux group-hover:translate-x-0" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
