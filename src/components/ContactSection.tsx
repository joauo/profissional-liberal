import { useEffect, useState, type FormEvent, type ReactElement, type RefObject } from 'react';
import { CheckCircle2, AlertCircle, Mail, MapPin, Phone, Send } from 'lucide-react';

interface ContactSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  prefilledSubject: string;
  onClearPrefill: () => void;
}

export function ContactSection({
  nameInputRef,
  prefilledSubject,
  onClearPrefill,
}: ContactSectionProps): ReactElement {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (prefilledSubject) {
      setMessage((prev) =>
        prev.trim().length > 0 ? prev : `Hi Arjun, I’d like to discuss ${prefilledSubject}.`
      );
      onClearPrefill();
    }
  }, [prefilledSubject, onClearPrefill]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string; message?: string };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Could not send message. Please check your details.');
        return;
      }

      setStatus('success');
      setFeedback(
        data.message ?? 'Thank you! Your message has been sent and Arjun will reply soon.'
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your message. Please try again.');
    }
  };

  return (
    <section id="contact" className="bg-[#F5F1E9] py-20 lg:py-24">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Column 1: Heading & Copy */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B7036] mb-3">
              GET IN TOUCH
            </p>
            <h2 className="font-serif text-[32px] sm:text-[36px] leading-[1.16] font-medium text-[#171717] text-balance">
              Let’s Build Something Amazing Together
            </h2>
            <p className="mt-4 text-[14px] leading-[1.65] text-[#5C5851] max-w-[340px]">
              Have a project in mind or want to work together? I’d love to hear from you.
            </p>
          </div>

          {/* Column 2: Contact Form */}
          <div className="lg:col-span-4">
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 text-[13.5px] bg-[#FAF8F4] text-[#171717] placeholder:text-[#827D74] border border-[#E0D9CC] focus:border-[#B09152] focus:outline-none rounded-[3px] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full px-4 py-3 text-[13.5px] bg-[#FAF8F4] text-[#171717] placeholder:text-[#827D74] border border-[#E0D9CC] focus:border-[#B09152] focus:outline-none rounded-[3px] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your Message"
                  className="w-full px-4 py-3 text-[13.5px] bg-[#FAF8F4] text-[#171717] placeholder:text-[#827D74] border border-[#E0D9CC] focus:border-[#B09152] focus:outline-none rounded-[3px] transition-colors resize-y min-h-[108px]"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3 text-[12.5px] text-[#264E36] bg-[#E8F2EC] border border-[#BDD7C6] rounded-[3px]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3 text-[12.5px] text-[#7D2828] bg-[#F8EAE9] border border-[#E4BFBC] rounded-[3px]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-[13px] font-medium text-[#FAF8F4] bg-[#B09152] hover:bg-[#9B7E43] disabled:opacity-70 rounded-[3px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Column 3: Contact Info Box */}
          <div className="lg:col-span-4 bg-[#FAF8F4] border border-[#E5DFD3] rounded-[4px] p-7 space-y-6">
            <div className="flex items-start gap-3.5">
              <Mail className="w-[18px] h-[18px] text-[#B09152] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11.5px] font-medium text-[#7A756C] mb-1">Email</p>
                <a
                  href="mailto:hello@arjundev.com"
                  className="text-[14px] font-medium text-[#171717] hover:text-[#8B7036] transition-colors"
                >
                  hello@arjundev.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="w-[18px] h-[18px] text-[#B09152] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11.5px] font-medium text-[#7A756C] mb-1">Phone</p>
                <a
                  href="tel:+919876543210"
                  className="text-[14px] font-medium text-[#171717] hover:text-[#8B7036] transition-colors tabular-nums"
                >
                  +91 98765 43210
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="w-[18px] h-[18px] text-[#B09152] stroke-[1.6] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11.5px] font-medium text-[#7A756C] mb-1">Location</p>
                <p className="text-[14px] font-medium text-[#171717]">Bangalore, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
