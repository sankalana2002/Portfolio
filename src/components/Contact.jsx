import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import confetti from 'canvas-confetti';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Simulate server submission & trigger confetti
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. Sachin will reply shortly.'
      });

      // Confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Fallback silently if confetti library issue
      }

      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/60 light:bg-slate-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 text-xs font-mono mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 font-sans mb-4">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Have a project idea, job opportunity, or collaboration in mind? Feel free to reach out anytime!
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="glass-card p-6 rounded-3xl border border-white/10 space-y-6 shadow-xl">
              <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-cyan" />
                <span>Contact Details</span>
              </h3>

              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-900/60 light:bg-slate-100 border border-white/10 hover:border-brand-blue transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-blue/20 text-brand-blue flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block">Email Address</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-800 group-hover:text-brand-blue transition-colors">
                    {personalInfo.email}
                  </span>
                </div>
              </a>

              {/* Phone */}
              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-900/60 light:bg-slate-100 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/20 text-brand-purple flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block">Phone Number</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-800">
                    {personalInfo.phone}
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-900/60 light:bg-slate-100 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/20 text-brand-cyan flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block">Location</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-800">
                    {personalInfo.location}
                  </span>
                </div>
              </div>

              {/* WhatsApp Direct Banner */}
              <a
                href={`https://wa.me/${personalInfo.whatsapp}?text=Hi%20Sachin,%20I%20visited%20your%20portfolio%20website%20and%20would%20like%20to%20connect.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>

            {/* Social Links Box */}
            <div className="glass-card p-6 rounded-3xl border border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">Profiles:</span>
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 light:bg-slate-200 text-xs text-slate-200 light:text-slate-800 hover:text-brand-cyan border border-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 light:bg-slate-200 text-xs text-slate-200 light:text-slate-800 hover:text-brand-blue border border-white/10 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 rounded-3xl border border-white/10 space-y-5 shadow-2xl relative"
            >
              <h3 className="text-2xl font-bold text-slate-100 light:text-slate-900 mb-2">
                Send a Message
              </h3>

              {status.message && (
                <div
                  className={`p-4 rounded-2xl text-xs font-mono flex items-center gap-2 border ${
                    status.type === 'error'
                      ? 'bg-red-500/10 text-red-400 border-red-500/30'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-100 border border-white/10 light:border-slate-300 text-slate-100 light:text-slate-900 text-sm focus:outline-none focus:border-brand-blue transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-100 border border-white/10 light:border-slate-300 text-slate-100 light:text-slate-900 text-sm focus:outline-none focus:border-brand-blue transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Software Development Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-100 border border-white/10 light:border-slate-300 text-slate-100 light:text-slate-900 text-sm focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message details here..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-slate-100 border border-white/10 light:border-slate-300 text-slate-100 light:text-slate-900 text-sm focus:outline-none focus:border-brand-blue transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan text-white font-semibold text-sm shadow-xl shadow-brand-blue/25 hover:shadow-brand-blue/40 hover:scale-[1.02] active:scale-98 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
