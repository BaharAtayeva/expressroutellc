import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // EmailJS Gönderim İşlemi
    emailjs.sendForm(
      'service_hhjff5a',      // ✅ SENİN SERVICE ID'N (Bunu yazdım)
      'template_4e4vvg9',      // ⚠️ EmailJS'den alıp buraya yapıştır (örn: template_abc123)
      form.current!,
      'p3fRgfJ2hpdOjdv4y'        // ⚠️ EmailJS'den alıp buraya yapıştır (örn: user_xyz123)
    )
    .then((result) => {
        console.log(result.text);
        setStatus('success');
        form.current?.reset(); // Formu temizle
        
        // 3 saniye sonra butonu eski haline getir
        setTimeout(() => setStatus('idle'), 3000);
    }, (error) => {
        console.log(error.text);
        setStatus('error');
    });
  };

  return (
    <div className="bg-white min-h-screen">
       {/* Resimli Header */}
      <div 
        className="relative pt-32 pb-20 text-center text-white bg-cover bg-center"
        style={{ backgroundImage: 'url("/contact_us.jpg")' }} 
      >
        <div className="absolute inset-0 bg-brand-navy/80"></div> 
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Have questions? Our support team is here to help 24/7.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Sol Taraf: Bilgiler */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-brand-light p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-brand-navy mb-6">Get In Touch</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full text-brand-orange shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy">Headquarters</h4>
                    <p className="text-slate-600">Based in Dallas TX<br/></p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full text-brand-orange shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy">Phone</h4>
                    <p className="text-slate-600">+1(469)202-3029<br/>832-815-2943</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full text-brand-orange shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy">Email</h4>
                    <p className="text-slate-600">info@expressroute.llc<br/></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sağ Taraf: Form */}
          <div className="lg:col-span-2">
            <form ref={form} onSubmit={sendEmail} className="bg-white p-8 rounded-xl shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold text-brand-navy mb-6">Send Message</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Your Name</label>
                  <input 
                    required
                    type="text" 
                    name="user_name" // EmailJS için önemli
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    name="user_email" // EmailJS için önemli
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Düzeltilen Kısım: Phone Number */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                <input 
                  required
                  type="text" 
                  name="contact_number" // Yeni alan adı
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                  placeholder="Phone Number"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                <input 
                  required
                  type="text" 
                  name="subject" // Yeni alan adı
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                  placeholder="Inquiry about services"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea 
                  required
                  rows={5}
                  name="message" // EmailJS için önemli
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={status === 'sending'}
                className={`w-full md:w-auto px-8 py-3 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all ${status === 'success' ? 'bg-green-600' : status === 'error' ? 'bg-red-600' : 'bg-brand-orange hover:bg-blue-800'}`}
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : status === 'success' ? (
                  'Message Sent Successfully!'
                ) : status === 'error' ? (
                  'Failed. Try Again.'
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;