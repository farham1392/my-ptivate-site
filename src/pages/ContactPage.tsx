import { useState, type FormEvent } from 'react';
import { submitContactMessage } from '../lib/dataService';
import { EMAIL_REGEX, FIELD_LIMITS, type ContactContent, type Language } from '../types';

interface ContactPageProps {
  lang: Language;
  contact: ContactContent;
}

export function ContactPage({ lang, contact }: ContactPageProps) {
  const isFa = lang === 'fa';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmitted(false);

    const validEmail = EMAIL_REGEX.test(email.trim());
    setEmailError(!validEmail);
    if (!validEmail) return;

    if (!name.trim() || !message.trim()) {
      setFormError(
        isFa
          ? 'لطفاً نام و متن پیام را کامل کنید.'
          : 'Please enter both your name and a message.'
      );
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage({
        senderName: name,
        senderEmail: email,
        language: lang,
        body: message,
      });
      setName('');
      setEmail('');
      setMessage('');
      setSubmitted(true);
    } catch {
      setFormError(
        isFa
          ? 'ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.'
          : 'Could not send your message. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-xl md:py-section">
      <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-xl md:gap-gutter items-start">
        {/* Intro & Contact Links */}
        <div className="md:col-span-5 flex flex-col items-start gap-lg">
          <div className="flex flex-col gap-xs">
            <p
              className={
                isFa
                  ? 'text-label-fa text-gold-ink'
                  : 'text-eyebrow-latin uppercase text-gold-ink'
              }
            >
              {isFa ? contact.eyebrowFa : contact.eyebrowEn}
            </p>
            <h1 className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}>
              {isFa ? contact.titleFa : contact.titleEn}
            </h1>
          </div>

          <p
            className={`text-ink-soft max-w-[65ch] text-pretty ${
              isFa ? 'text-body-fa' : 'text-body-en'
            }`}
          >
            {isFa ? contact.introFa : contact.introEn}
          </p>

          <dl className="w-full border-t border-line pt-lg flex flex-col gap-md">
            <div className="flex items-baseline justify-between gap-md">
              <dt className={`text-ink-soft ${isFa ? 'text-label-fa' : 'text-label-en font-medium'}`}>
                {isFa ? 'ایمیل' : 'Email'}
              </dt>
              <dd>
                <a
                  href={`mailto:${contact.email}`}
                  dir="ltr"
                  className="text-meta-latin text-gold-ink underline underline-offset-[3px] hover:text-ink"
                >
                  {contact.email}
                </a>
              </dd>
            </div>

            {contact.linkedinUrl && (
              <div className="flex items-baseline justify-between gap-md">
                <dt className={`text-ink-soft ${isFa ? 'text-label-fa' : 'text-label-en font-medium'}`}>
                  {isFa ? 'لینکدین' : 'LinkedIn'}
                </dt>
                <dd>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    dir="ltr"
                    className="text-meta-latin text-gold-ink underline underline-offset-[3px] hover:text-ink"
                  >
                    {contact.linkedinLabel}
                  </a>
                </dd>
              </div>
            )}

            {contact.githubUrl && (
              <div className="flex items-baseline justify-between gap-md">
                <dt className={`text-ink-soft ${isFa ? 'text-label-fa' : 'text-label-en font-medium'}`}>
                  {isFa ? 'گیت‌هاب' : 'GitHub'}
                </dt>
                <dd>
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    dir="ltr"
                    className="text-meta-latin text-gold-ink underline underline-offset-[3px] hover:text-ink"
                  >
                    {contact.githubLabel}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Contact Form Card */}
        <div className="md:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-lg"
          >
            <label className="flex flex-col gap-xs">
              <span className={`font-medium text-ink ${isFa ? 'text-label-fa' : 'text-label-en'}`}>
                {isFa ? 'نام' : 'Name'}
              </span>
              <input
                type="text"
                maxLength={FIELD_LIMITS.ROLE}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isFa ? 'نام و نام خانوادگی' : 'Full name'}
                className={`h-12 px-md rounded-md bg-surface border border-line text-ink placeholder:text-ink-soft/60 focus:border-gold-ink focus:outline-none transition-colors ${
                  isFa ? 'text-body-fa' : 'text-body-en'
                }`}
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className={`font-medium text-ink ${isFa ? 'text-label-fa' : 'text-label-en'}`}>
                {isFa ? 'ایمیل' : 'Email'}
              </span>
              <input
                type="email"
                inputMode="email"
                dir="ltr"
                maxLength={FIELD_LIMITS.EMAIL}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(false);
                }}
                aria-invalid={emailError}
                placeholder="name@domain.com"
                className={`h-12 px-md rounded-md bg-surface border text-ink text-body-en placeholder:text-ink-soft/60 focus:border-gold-ink focus:outline-none transition-colors ${
                  emailError ? 'border-error' : 'border-line'
                }`}
              />
              <span className={`text-ink-soft ${isFa ? 'text-label-fa' : 'text-label-en'}`}>
                {isFa
                  ? 'پاسخ را به همین ایمیل می‌فرستم.'
                  : 'I will reply to this email address.'}
              </span>
              {emailError && (
                <span
                  role="alert"
                  className={`text-error ${isFa ? 'text-label-fa' : 'text-label-en'}`}
                >
                  {isFa
                    ? 'ایمیل را با شکل name@domain.com بنویسید.'
                    : 'Enter an email in the format name@domain.com.'}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-xs">
              <span className={`font-medium text-ink ${isFa ? 'text-label-fa' : 'text-label-en'}`}>
                {isFa ? 'پیام' : 'Message'}
              </span>
              <textarea
                maxLength={FIELD_LIMITS.MESSAGE_BODY}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isFa
                    ? 'درباره پروژه یا پرسش خود بنویسید.'
                    : 'Write about your project or question.'
                }
                className={`min-h-[140px] p-md rounded-md bg-surface border border-line text-ink placeholder:text-ink-soft/60 focus:border-gold-ink focus:outline-none transition-colors ${
                  isFa ? 'text-body-fa' : 'text-body-en'
                }`}
              />
            </label>

            {formError && (
              <p
                role="alert"
                className={`text-error ${isFa ? 'text-label-fa' : 'text-label-en'}`}
              >
                {formError}
              </p>
            )}

            {submitted && (
              <p
                role="status"
                className={`text-gold-ink font-medium ${isFa ? 'text-label-fa' : 'text-label-en'}`}
              >
                {isFa
                  ? 'پیام شما با موفقیت ثبت شد. سپاس از ارتباط شما.'
                  : 'Your message has been sent. Thank you for reaching out.'}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`w-full inline-flex items-center justify-center h-12 px-lg rounded-md bg-gold text-ink hover:bg-gold-soft disabled:opacity-60 cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink ${
                isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
              }`}
            >
              {submitting
                ? isFa
                  ? 'در حال ارسال...'
                  : 'Sending...'
                : isFa
                  ? 'فرستادن پیام'
                  : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
