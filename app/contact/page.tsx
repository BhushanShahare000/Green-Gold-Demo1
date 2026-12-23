'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Award, Sparkles } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 bg-sand">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
          CONCIERGE & CORPORATE GIFTING
        </span>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-noir-950">
          Connect with Green Gold Organics
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-gray-600">
          Have questions regarding our pure Mysore Sandalwood batches, bespoke luxury drawer gifting boxes, or bulk temple requirements? We are honored to assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Contact Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-gold-900/15 p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="font-serif text-xl font-bold text-noir-950 flex items-center gap-2">
              <Award className="w-5 h-5 text-gold-600" />
              Green Gold Sanctuary
            </h2>

            <div className="space-y-5 text-xs text-gray-700">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 border border-amber-300 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-noir-950 text-sm">Harvest & Experience Centre</h4>
                  <p className="text-gray-600 mt-1 leading-relaxed">
                    Green Gold Organics Sanctuary, Mysore Forest Reserve & Ram Nagar, Nagpur, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 border border-amber-300 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-noir-950 text-sm">Concierge Helpline</h4>
                  <a
                    href="tel:+919421708516"
                    className="text-gold-700 font-semibold hover:underline block mt-1"
                  >
                    +91 94217 08516
                  </a>
                  <p className="text-gray-500 text-[11px] mt-0.5">
                    Monday to Saturday: 10:00 AM - 8:00 PM IST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 border border-amber-300 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-noir-950 text-sm">Direct Inquiries</h4>
                  <a
                    href="mailto:care@greengoldorganics.in"
                    className="text-gold-700 font-semibold hover:underline block mt-1"
                  >
                    care@greengoldorganics.in
                  </a>
                  <p className="text-gray-500 text-[11px] mt-0.5">
                    We typically reply within 2-4 business hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 border border-amber-300 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-noir-950 text-sm">Dispatches & Orders</h4>
                  <p className="text-gray-600 mt-1">
                    Orders placed before 2:00 PM IST dispatch the same day with tamper-proof seal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-gold-900/15 p-6 sm:p-10 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-noir-950 mb-2">
              Send an Inquiry
            </h2>
            <p className="text-xs text-gray-600 mb-6">
              Fill in your details below and our Ayurvedic product specialist will contact you directly.
            </p>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-lg font-bold text-emerald-900">
                  Inquiry Received with Devotion!
                </h3>
                <p className="text-xs text-emerald-700 max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{name}</strong>. Our team will connect with you at{' '}
                  <strong>{email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-3 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-xl"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ramesh Iyer"
                      className="w-full px-4 py-2.5 rounded-xl border border-gold-900/20 text-xs focus:outline-none focus:border-gold-600 focus:ring-1 focus:ring-gold-500 bg-sand/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. ramesh@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-gold-900/20 text-xs focus:outline-none focus:border-gold-600 focus:ring-1 focus:ring-gold-500 bg-sand/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Phone Number (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98234 56789"
                    className="w-full px-4 py-2.5 rounded-xl border border-gold-900/20 text-xs focus:outline-none focus:border-gold-600 focus:ring-1 focus:ring-gold-500 bg-sand/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Your Message / Product Inquiry *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Inquire about Sandalwood sticks bundles, custom wedding gift boxes, bulk powder pouches, or usage questions..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gold-900/20 text-xs focus:outline-none focus:border-gold-600 focus:ring-1 focus:ring-gold-500 bg-sand/30"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Transmitting...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
