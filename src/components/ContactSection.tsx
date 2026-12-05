import { FormEvent, useEffect, useId, useState } from 'react';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import { HelpOption } from '../data/corporateData';

interface ContactSectionProps {
  selectedHelpOption: HelpOption;
}

interface FormValues {
  fullName: string;
  workEmail: string;
  companyName: string;
  helpOption: HelpOption;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  companyName?: string;
}

const RECIPIENT_EMAIL = 'daisy@nextdialcareers.com';

const HELP_OPTIONS: HelpOption[] = [
  'B2B Growth',
  'B2C Acquisition',
  'Custom Dedicated Pods',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildMailtoHref(values: FormValues): string {
  const subject = `Partner With Us: ${values.helpOption} — ${values.companyName}`;
  const body = [
    'Hello Daisy,',
    '',
    'I would like to submit a partnership inquiry for Ethana Group (d/b/a Nextdial Careers):',
    '',
    `Full Name: ${values.fullName}`,
    `Work Email: ${values.workEmail}`,
    `Company Name: ${values.companyName}`,
    `How Can We Help: ${values.helpOption}`,
    '',
    'Please let us know your availability for a consultation.',
  ].join('\n');

  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactSection({ selectedHelpOption }: ContactSectionProps) {
  const uid = useId();
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    workEmail: '',
    companyName: '',
    helpOption: selectedHelpOption,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      helpOption: selectedHelpOption,
    }));
    setSubmitted(null);
  }, [selectedHelpOption]);

  const validate = (draft: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (draft.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(draft.workEmail.trim())) {
      next.workEmail = 'Please enter a valid work email address.';
    }
    if (draft.companyName.trim().length < 2) {
      next.companyName = 'Please enter your company name.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitted(values);
    setCopied(false);

    const mailtoHref = buildMailtoHref(values);
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopySummary = async () => {
    if (!submitted || !navigator.clipboard) return;
    const summaryText = [
      `To: ${RECIPIENT_EMAIL}`,
      `Subject: Partner With Us: ${submitted.helpOption} — ${submitted.companyName}`,
      '',
      `Full Name: ${submitted.fullName}`,
      `Work Email: ${submitted.workEmail}`,
      `Company Name: ${submitted.companyName}`,
      `How Can We Help: ${submitted.helpOption}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setCopied(false);
    setValues({
      fullName: '',
      workEmail: '',
      companyName: '',
      helpOption: selectedHelpOption,
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-slate-500 mb-3">
              Partner With Us
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B1E36] [text-wrap:balance]">
              Ready to elevate your customer operations?
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Share your growth objectives and our leadership team will schedule a tailored consultation to align on talent, onboarding timeline, and team structure.
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 space-y-3 text-sm">
              <div className="font-semibold text-[#0B1E36]">
                Ethana Group (d/b/a Nextdial Careers)
              </div>
              <div className="text-slate-600">
                Global Customer Experience &amp; Outbound Growth Operations
              </div>
              <div>
                <a
                  href={`mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent('Partner With Us — Ethana Group')}`}
                  className="inline-flex items-center gap-2 font-medium text-[#0B1E36] underline underline-offset-4 decoration-slate-300 hover:decoration-[#0B1E36]"
                >
                  <Mail className="w-4 h-4 text-slate-500" />
                  <span>{RECIPIENT_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-xl bg-[#F8FAFC] border border-slate-200">
              {submitted ? (
                <div className="py-4 space-y-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-2.5 text-emerald-700 font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Inquiry prepared for {RECIPIENT_EMAIL}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Thank you, <span className="font-medium text-[#0B1E36]">{submitted.fullName}</span>{' '}
                    ({submitted.companyName}). Your inquiry regarding{' '}
                    <span className="font-medium text-[#0B1E36]">{submitted.helpOption}</span> is ready
                    to send directly to{' '}
                    <a
                      href={buildMailtoHref(submitted)}
                      className="font-medium text-[#0B1E36] underline underline-offset-4"
                    >
                      {RECIPIENT_EMAIL}
                    </a>
                    .
                  </p>
                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(submitted)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[40px] text-sm font-semibold text-[#0B1E36] bg-[#00D2C4] hover:bg-[#00BEB1] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email {RECIPIENT_EMAIL}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-medium text-[#0B1E36] border border-slate-300 bg-white hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied Details' : 'Copy Details'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 min-h-[40px] text-sm font-medium text-slate-600 hover:text-[#0B1E36] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor={`${uid}-full-name`}
                      className="block text-sm font-medium text-[#0B1E36] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id={`${uid}-full-name`}
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Morgan Ellis"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? `${uid}-full-name-err` : undefined}
                      className={`w-full px-4 py-3 min-h-[44px] text-sm text-[#0B1E36] bg-white rounded-lg border transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#0B1E36] ${
                        errors.fullName ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id={`${uid}-full-name-err`}
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor={`${uid}-work-email`}
                        className="block text-sm font-medium text-[#0B1E36] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id={`${uid}-work-email`}
                        type="email"
                        autoComplete="email"
                        value={values.workEmail}
                        onChange={(e) => {
                          setValues({ ...values, workEmail: e.target.value });
                          if (errors.workEmail) setErrors({ ...errors, workEmail: undefined });
                        }}
                        placeholder="morgan@enterprise.com"
                        aria-invalid={Boolean(errors.workEmail)}
                        aria-describedby={errors.workEmail ? `${uid}-work-email-err` : undefined}
                        className={`w-full px-4 py-3 min-h-[44px] text-sm text-[#0B1E36] bg-white rounded-lg border transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#0B1E36] ${
                          errors.workEmail ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.workEmail && (
                        <p
                          id={`${uid}-work-email-err`}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.workEmail}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${uid}-company-name`}
                        className="block text-sm font-medium text-[#0B1E36] mb-1.5"
                      >
                        Company Name
                      </label>
                      <input
                        id={`${uid}-company-name`}
                        type="text"
                        autoComplete="organization"
                        value={values.companyName}
                        onChange={(e) => {
                          setValues({ ...values, companyName: e.target.value });
                          if (errors.companyName) setErrors({ ...errors, companyName: undefined });
                        }}
                        placeholder="Alderbrook Holdings"
                        aria-invalid={Boolean(errors.companyName)}
                        aria-describedby={
                          errors.companyName ? `${uid}-company-name-err` : undefined
                        }
                        className={`w-full px-4 py-3 min-h-[44px] text-sm text-[#0B1E36] bg-white rounded-lg border transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#0B1E36] ${
                          errors.companyName ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.companyName && (
                        <p
                          id={`${uid}-company-name-err`}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.companyName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-help-option`}
                      className="block text-sm font-medium text-[#0B1E36] mb-1.5"
                    >
                      How can we help?
                    </label>
                    <select
                      id={`${uid}-help-option`}
                      value={values.helpOption}
                      onChange={(e) =>
                        setValues({
                          ...values,
                          helpOption: e.target.value as HelpOption,
                        })
                      }
                      className="w-full px-4 py-3 min-h-[44px] text-sm text-[#0B1E36] bg-white rounded-lg border border-slate-300 transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#0B1E36]"
                    >
                      {HELP_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      We respond to all partnership inquiries within one business day.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[44px] text-sm font-semibold text-[#0B1E36] bg-[#00D2C4] hover:bg-[#00BEB1] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
                    >
                      <span>Send Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
