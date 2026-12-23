"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
  consent: false,
  fax_number: "",
};

const defaultLabels = {
  name: "Full Name",
  email: "Email Address",
  phone: "Phone Number (with country code)",
  company: "Company Name",
  message: "Message",
  messagePlaceholder: "Building height, facade width, type of work, delivery city, buy or rent...",
  consent:
    "I consent to the storage and processing of my personal data in accordance with Law No. 6698 on the Protection of Personal Data, and I agree to be contacted.",
  consentError: "Please accept the data processing consent to continue.",
  submit: "Send Message",
  sending: "Sending...",
  success: "Message sent successfully! We will get back to you soon.",
  error: "Failed to send message. Please try again or contact us directly.",
};

const ContactForm = ({ labels: t = defaultLabels }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);

    if (!formData.consent) {
      setStatus({
        type: "error",
        message: t.consentError,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          page: window.location.pathname,
          elapsed: Date.now() - openedAt.current,
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus({
        type: "success",
        message: t.success,
      });
      setFormData(initialFormState);
    } catch (error) {
      setStatus({
        type: "error",
        message: t.error,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Spam trap: hidden from people and screen readers, filled in by bots. */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="fax_number"
          aria-label="Leave empty"
          value={formData.fax_number}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
          {t.name} *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
          {t.email} *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
          {t.phone}
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">
          {t.company}
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
          {t.message} *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
          placeholder={t.messagePlaceholder}
        ></textarea>
      </div>

      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={formData.consent}
          onChange={handleChange}
          className="mt-1 w-4 h-4 text-red-600 border-slate-300 rounded focus:ring-red-500"
        />
        <label htmlFor="consent" className="text-sm text-slate-600">
          {t.consent}
        </label>
      </div>

      {status ? (
        <div
          className={`rounded-lg px-4 py-3 text-sm ${
            status.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}
          role="status"
          aria-live="polite"
        >
          {status.message}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors font-medium"
      >
        {isSubmitting ? (
          <span>{t.sending}</span>
        ) : (
          <>
            <Send className="w-5 h-5" />
            <span>{t.submit}</span>
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;
