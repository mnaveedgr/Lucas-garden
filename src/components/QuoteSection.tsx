import React, { useState, useRef, useEffect } from 'react';
import {
  UploadCloud,
  X,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data/siteData';

interface QuoteSectionProps {
  heading?: string;
  description?: string;
  prefilledSubject?: string;
}

interface UploadedPhoto {
  id: string;
  file: File;
  previewUrl: string;
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({
  heading = 'Request Your Free Gardening Quote',
  description = 'Get a free, no-obligation quote for any gardening service in Nottingham. Whether it’s grass cutting, hedge trimming, or landscaping, Lucas Gardening LTD will help bring your garden vision to life. Simply send us pictures of your garden or waste, or give us a call.',
  prefilledSubject,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [message, setMessage] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setMessage((prev) => {
        const prefix = `Service enquiry: ${prefilledSubject}`;
        if (!prev.trim()) return prefix.slice(0, 180);
        return prev;
      });
    }
  }, [prefilledSubject]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const validFiles = Array.from(fileList).filter((file) =>
      file.type.startsWith('image/')
    );
    const nextPhotos: UploadedPhoto[] = validFiles.slice(0, 6 - photos.length).map((file) => ({
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...nextPhotos]);
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'Please enter a valid UK phone number.';
    }
    if (!postcode.trim() || postcode.trim().length < 4) {
      nextErrors.postcode = 'Please enter your Nottingham postal code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappPrefilledUrl = `https://api.whatsapp.com/send/?phone=447453288452&text=${encodeURIComponent(
    `Hello Lucas Gardening LTD, I would like a free quote.\nName: ${name}\nPostcode: ${postcode}\nPhone: ${phone}\nDetails: ${message || 'Garden service enquiry'}`
  )}&type=phone_number&app_absent=0`;

  return (
    <section id="quote-form" className="py-16 lg:py-24 bg-[#112219] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Nottingham Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#8CE2AE] mb-2">
                Free Quote · No Obligation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {heading}
              </h2>
              <p className="mt-4 text-base text-[#C8D6CC] leading-relaxed">
                {description}
              </p>
            </div>

            <div className="border-t border-white/12 pt-6 space-y-5">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-start gap-4 group"
              >
                <span className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-[#1B7F46] transition-colors">
                  <Phone className="w-4 h-4 text-[#8CE2AE] group-hover:text-white" />
                </span>
                <div>
                  <div className="text-xs text-[#9BB0A3]">Phone</div>
                  <div className="text-base font-semibold text-white tabular-nums group-hover:text-[#8CE2AE] transition-colors">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-4 group"
              >
                <span className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-[#1B7F46] transition-colors">
                  <Mail className="w-4 h-4 text-[#8CE2AE] group-hover:text-white" />
                </span>
                <div>
                  <div className="text-xs text-[#9BB0A3]">E-mail</div>
                  <div className="text-base font-semibold text-white group-hover:text-[#8CE2AE] transition-colors">
                    {COMPANY_INFO.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#8CE2AE]" />
                </span>
                <div>
                  <div className="text-xs text-[#9BB0A3]">Address</div>
                  <div className="text-base font-medium text-white">
                    {COMPANY_INFO.address}
                  </div>
                  <div className="text-xs text-[#9BB0A3] mt-1 font-mono tabular-nums">
                    Company number: {COMPANY_INFO.companyNumber}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B7F46] hover:bg-[#219553] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Photos via WhatsApp</span>
              </a>

              <a
                href={COMPANY_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 hover:bg-white/10 text-white text-sm font-medium transition-colors"
              >
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Quote & Photo Upload Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white text-[#111A14] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#111A14]/10"
            >
              {submitted ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-[#1B7F46]/12 text-[#1B7F46] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#111A14]">
                      Quote Request Prepared
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#4A594F] max-w-md mx-auto">
                      Thank you, <strong>{name}</strong>. Your details for{' '}
                      <strong>{postcode.toUpperCase()}</strong>
                      {photos.length > 0 ? ` with ${photos.length} photo(s)` : ''} are ready.
                      Send instantly via WhatsApp or email to our Nottingham team for the fastest response.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappPrefilledUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1B7F46] hover:bg-[#156638] text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        `Free Quote Request - ${postcode}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nPostcode: ${postcode}\nMessage: ${message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#111A14]/20 hover:bg-[#F1F4EF] text-[#111A14] text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setPostcode('');
                      setMessage('');
                      setPhotos([]);
                    }}
                    className="text-xs font-medium text-[#5C6B61] hover:text-[#111A14] underline"
                  >
                    Submit another quote enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-name" className="block text-sm font-semibold text-[#111A14] mb-1.5">
                        Name <span className="text-[#C83E3B]">*</span>
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#111A14]/20 bg-[#F9FAF8] text-sm text-[#111A14] placeholder:text-[#78877D] focus:outline-none focus:border-[#1B7F46] focus:bg-white transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#C83E3B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-email" className="block text-sm font-semibold text-[#111A14] mb-1.5">
                        Email Address <span className="text-[#C83E3B]">*</span>
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder="you@example.co.uk"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#111A14]/20 bg-[#F9FAF8] text-sm text-[#111A14] placeholder:text-[#78877D] focus:outline-none focus:border-[#1B7F46] focus:bg-white transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#C83E3B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#111A14] mb-1.5">
                        Phone Number <span className="text-[#C83E3B]">*</span>
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        placeholder="07453 288 452"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#111A14]/20 bg-[#F9FAF8] text-sm text-[#111A14] placeholder:text-[#78877D] focus:outline-none focus:border-[#1B7F46] focus:bg-white transition-colors"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#C83E3B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-postcode" className="block text-sm font-semibold text-[#111A14] mb-1.5">
                        Postal code <span className="text-[#C83E3B]">*</span>
                      </label>
                      <input
                        id="quote-postcode"
                        type="text"
                        required
                        value={postcode}
                        onChange={(e) => {
                          setPostcode(e.target.value);
                          if (errors.postcode) setErrors((prev) => ({ ...prev, postcode: '' }));
                        }}
                        placeholder="e.g. NG2 4EQ"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#111A14]/20 bg-[#F9FAF8] text-sm text-[#111A14] placeholder:text-[#78877D] focus:outline-none focus:border-[#1B7F46] focus:bg-white transition-colors"
                      />
                      {errors.postcode && (
                        <p className="mt-1 text-xs text-[#C83E3B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.postcode}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message Field with 0 / 180 Counter */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="quote-message" className="text-sm font-semibold text-[#111A14]">
                        Message
                      </label>
                      <span className="font-mono text-xs text-[#5C6B61] tabular-nums">
                        {message.length} / 180
                      </span>
                    </div>
                    <textarea
                      id="quote-message"
                      rows={3}
                      maxLength={180}
                      value={message}
                      onChange={(e) => setMessage(e.target.value.slice(0, 180))}
                      placeholder="Tell us about your lawn, hedge, fence, or clearance work..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#111A14]/20 bg-[#F9FAF8] text-sm text-[#111A14] placeholder:text-[#78877D] focus:outline-none focus:border-[#1B7F46] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  {/* Upload Photos Drag & Drop */}
                  <div>
                    <label className="block text-sm font-semibold text-[#111A14] mb-1.5">
                      Upload Photos
                    </label>
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        addFiles(e.dataTransfer.files);
                      }}
                      className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                        isDragging
                          ? 'border-[#1B7F46] bg-[#1B7F46]/6'
                          : 'border-[#111A14]/18 bg-[#F9FAF8] hover:border-[#1B7F46]/50'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => addFiles(e.target.files)}
                        className="hidden"
                      />
                      <UploadCloud className="w-7 h-7 text-[#1B7F46] mx-auto mb-2" />
                      <p className="text-sm text-[#37463C]">
                        Drag and Drop (or){' '}
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="font-semibold text-[#1B7F46] hover:underline"
                        >
                          Choose Files
                        </button>
                      </p>
                      <p className="text-xs text-[#5C6B61] mt-1">
                        {photos.length === 0
                          ? 'No file chosen · Simply send pictures of your garden or waste'
                          : `${photos.length} photo(s) attached`}
                      </p>
                    </div>

                    {photos.length > 0 && (
                      <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                        {photos.map((photo) => (
                          <div
                            key={photo.id}
                            className="relative aspect-square rounded-lg overflow-hidden border border-[#111A14]/15 bg-[#EEF1EC]"
                          >
                            <img
                              src={photo.previewUrl}
                              alt={photo.file.name}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              aria-label={`Remove ${photo.file.name}`}
                              onClick={() => removePhoto(photo.id)}
                              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-lg bg-[#1B7F46] hover:bg-[#156638] text-white text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46] focus-visible:ring-offset-2"
                  >
                    Request My Free Quote
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
