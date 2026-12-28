import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Send, X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProjectName?: string;
}

const SERVICE_OPTIONS = [
  '3D Modeling',
  'Rendering',
  'Motion Design',
  'Branding',
  'Web Design',
];

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultProjectName,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState('3D Modeling');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultProjectName) {
      setMessage(`Interested in a project inspired by ${defaultProjectName}. `);
    }
  }, [defaultProjectName]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('jack@jack3d.studio');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[36px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-6 sm:p-8 md:p-10 text-[#D7E2EA]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2
                  id="contact-modal-title"
                  className="hero-heading font-black uppercase tracking-tight leading-none text-3xl sm:text-4xl"
                >
                  Let&rsquo;s Collaborate
                </h2>
                <p className="text-[#D7E2EA]/65 font-light text-sm sm:text-base mt-2">
                  Tell Jack about your timeline, scope, and visual goals.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close contact dialog"
                className="w-10 h-10 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-full border-2 border-[#D7E2EA] flex items-center justify-center text-[#D7E2EA]">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-medium uppercase tracking-wide">
                  Inquiry Received
                </h3>
                <p className="text-[#D7E2EA]/70 font-light max-w-sm leading-relaxed">
                  Thanks {name}! Jack will review your {selectedService.toLowerCase()} brief and
                  reply to {email} within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-4 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 text-sm hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/65">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="rounded-2xl border border-[#D7E2EA]/25 bg-[#141518] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/65">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="rounded-2xl border border-[#D7E2EA]/25 bg-[#141518] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/65">
                    Discipline
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = selectedService === service;
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className={`px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#D7E2EA] text-[#0C0C0C] font-medium'
                              : 'border border-[#D7E2EA]/25 text-[#D7E2EA]/75 hover:border-[#D7E2EA]/60'
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/65">
                    Project Brief
                  </span>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your vision, deliverables, or target launch window..."
                    className="rounded-2xl border border-[#D7E2EA]/25 bg-[#141518] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA] resize-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied jack@jack3d.studio</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>jack@jack3d.studio</span>
                      </>
                    )}
                  </button>

                  <button
                    type="submit"
                    className="contact-btn inline-flex items-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-8 py-3.5 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <span>Send Brief</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
