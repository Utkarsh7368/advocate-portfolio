import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

// ============================================================
// EmailJS Setup Instructions for the Advocate:
// 1. Go to https://www.emailjs.com/ and create a FREE account
// 2. Create an Email Service (Gmail is easiest) — note Service ID
// 3. Create an Email Template with variables: {{from_name}}, {{phone}}, {{message}}, {{to_email}}
//    Note the Template ID
// 4. Get your Public Key from Account > API Keys
// 5. Replace the placeholders below:
// ============================================================
const EMAILJS_SERVICE_ID = 'service_94xzka1';       // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_1v31zup';    // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY = 'AhYYJwDsQSfcR5xaV';       // e.g. 'abcd1234XYZ'
const ADVOCATE_EMAIL = 'pg491467@gmail.com';

const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required.';
    const digits = form.phone.replace(/\D/g, '');
    if (!digits) errs.phone = 'Phone number is required.';
    else if (digits.length < 10) errs.phone = 'Phone number must be at least 10 digits.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          phone: form.phone,
          message: form.message || 'No message provided.',
          to_email: ADVOCATE_EMAIL,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm({ name: '', phone: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } }
  };

  return (
    <section id="contact" className="py-32 bg-[#050B14] relative overflow-hidden">
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-legalGold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">

          {/* Left — Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex-1"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-16 bg-legalGold" />
              <span className="text-legalGold uppercase tracking-[0.3em] text-xs font-bold">Get In Touch</span>
            </motion.div>

            <motion.h2 variants={itemVariants} className="font-playfair text-5xl md:text-7xl font-bold text-white mb-8 leading-[1.1]">
              Schedule a<br /><span className="text-legalGold italic">Consultation</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 font-light text-lg mb-14 max-w-md">
              Available for strategic legal consultations and urgent litigation matters in Lucknow, Prayagraj, and Auraiya.
            </motion.p>

            <div className="space-y-10">
              {[
                { icon: <Phone size={22} />, title: 'Chamber Phone', lines: ['+91 9411435204', '+91 9997319666'] },
                { icon: <Mail size={22} />, title: 'Direct Email', lines: ['advkamlesh20@gmail.com', 'kk0342@gmail.com'] },
                { icon: <MapPin size={22} />, title: 'Primary Address', lines: ['48 Kaushal Puri, Ram Jankipuram', 'Gali No 11, Chhota Bharwara,', 'Gomti Nagar, Lucknow'] },
              ].map((item, i) => (
                <motion.div key={i} variants={itemVariants} className="flex items-start gap-6 group cursor-pointer">
                  <div className="w-14 h-14 flex items-center justify-center bg-white/5 border border-white/10 rounded-full group-hover:border-legalGold group-hover:bg-legalGold/10 transition-all duration-500 text-legalGold flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white text-xs uppercase tracking-widest font-semibold mb-2">{item.title}</h4>
                    {item.lines.map((l, j) => (
                      <p key={j} className="text-gray-400 text-base group-hover:text-legalGold transition-colors">{l}</p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full lg:max-w-xl"
          >
            <div className="bg-[#0A192F]/80 backdrop-blur-2xl border border-white/10 p-10 md:p-14 rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.4)] relative overflow-hidden">
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-legalGold/5 rounded-bl-full pointer-events-none" />

              <h3 className="font-playfair text-3xl md:text-4xl text-white mb-2">Request Callback</h3>
              <p className="text-gray-400 font-light mb-10 text-sm">We'll call you back within 24 hours. Confidentiality assured.</p>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-6 py-16 text-center"
                >
                  <CheckCircle size={56} className="text-green-400" />
                  <h4 className="font-playfair text-3xl text-white">Request Received!</h4>
                  <p className="text-gray-400">Advocate Kamlesh Kumar will contact you shortly.</p>
                  <button onClick={() => setStatus(null)} className="text-legalGold underline underline-offset-4 text-sm mt-2">Submit another request</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="relative group">
                    <input
                      type="text"
                      id="name"
                      value={form.name}
                      onChange={handleChange}
                      className={`peer w-full bg-transparent border-b py-3 text-white focus:outline-none transition-colors placeholder-transparent ${
                        errors.name ? 'border-red-400' : 'border-white/20 focus:border-legalGold'
                      }`}
                      placeholder="Full Name"
                    />
                    <label htmlFor="name" className="absolute left-0 -top-3.5 text-[10px] text-gray-500 uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-legalGold">Full Name *</label>
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div className="relative group">
                    <input
                      type="tel"
                      id="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className={`peer w-full bg-transparent border-b py-3 text-white focus:outline-none transition-colors placeholder-transparent ${
                        errors.phone ? 'border-red-400' : 'border-white/20 focus:border-legalGold'
                      }`}
                      placeholder="Phone Number"
                    />
                    <label htmlFor="phone" className="absolute left-0 -top-3.5 text-[10px] text-gray-500 uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-legalGold">Phone Number *</label>
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div className="relative group pt-4">
                    <textarea
                      id="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      className="peer w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-legalGold transition-colors placeholder-transparent resize-none"
                      placeholder="Case Description"
                    />
                    <label htmlFor="message" className="absolute left-0 top-0 text-[10px] text-gray-500 uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-7 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-legalGold">Brief Case Description</label>
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-3 text-red-400 text-sm">
                      <AlertCircle size={16} />
                      <span>Failed to send. Please call us directly at +91 9411435204</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative w-full bg-transparent border border-legalGold text-legalGold font-bold uppercase tracking-widest py-5 overflow-hidden transition-colors duration-300 mt-4 rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span className="absolute inset-0 bg-legalGold transform -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                    <span className="relative z-10 flex items-center justify-center gap-3 group-hover:text-[#050B14] transition-colors">
                      {status === 'sending' ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Request
                          <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
