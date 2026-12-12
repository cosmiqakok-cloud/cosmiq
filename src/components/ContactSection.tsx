import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_DETAILS } from '../data/portfolioData';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    subject: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DETAILS.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please enter your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please provide a valid email address.');
      return;
    }

    setSubmittedRecord({
      name: trimmedName,
      subject: trimmedSubject || 'Portfolio Inquiry',
    });

    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const renderSocialIcon = (socialName: string) => {
    if (socialName === 'GitHub') {
      return <Github className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />;
    }
    if (socialName === 'LinkedIn') {
      return <Linkedin className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />;
    }
    return <ArrowUpRight className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 bg-[#050D1F]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">04. Get in Touch</p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Let&apos;s connect on security, code, or web collaborations.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            {CONTACT_DETAILS.availability}. Reach out directly by email, social channels, or the
            contact form below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Email & Social Links */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#071126] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#0B1936]">
                  <Mail className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Direct Email</p>
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="font-display text-base font-semibold text-white hover:text-[#38BDF8] transition-colors break-all"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONTACT_DETAILS.email}?subject=Portfolio%20Inquiry%20for%20Akok%20Mayol`}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email Directly</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#0B1936] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#071126] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#0B1936]">
                  <MapPin className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Location &amp; Campus</p>
                  <p className="font-display text-base font-semibold text-white">
                    {CONTACT_DETAILS.university} · {CONTACT_DETAILS.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="rounded-2xl border border-slate-800 bg-[#071126] p-6">
              <h3 className="font-display text-base font-semibold text-white">
                Social Profiles
              </h3>
              <div className="mt-4 space-y-3">
                {CONTACT_DETAILS.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-[#0B1936]/70 p-3.5 transition-colors hover:border-[#38BDF8]/60 hover:bg-[#0B1936]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {renderSocialIcon(social.name)}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {social.name}{' '}
                          <span className="font-normal text-slate-400">
                            · {social.handle}
                          </span>
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {social.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="rounded-2xl border border-slate-800 bg-[#071126] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-white">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Share project ideas, internship opportunities, or academic collaboration inquiries.
            </p>

            {submittedRecord && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border border-[#38BDF8]/40 bg-[#0B1936] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Message prepared for Akok Mayol
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Thank you, {submittedRecord.name}. Your inquiry regarding &ldquo;
                      {submittedRecord.subject}&rdquo; has been recorded. You can also send a
                      direct email to{' '}
                      <a
                        href={`mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent(
                          submittedRecord.subject,
                        )}`}
                        className="font-medium text-[#38BDF8] underline"
                      >
                        {CONTACT_DETAILS.email}
                      </a>
                      .
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="text-xs font-medium text-slate-400 hover:text-white"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-rose-500/50 bg-rose-950/40 px-4 py-3 text-sm text-rose-200"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-[#040A18] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-[#040A18] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, cybersecurity study, or inquiry"
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-[#040A18] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-[#040A18] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-400">
                  Direct destination: {CONTACT_DETAILS.email}
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] electric-glow whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
