import React, { useState, useEffect } from 'react';
import { ContactMessage } from '../types';
import { SERVICES_EN, SERVICES_RU } from '../data';
import { Check, Send, AlertCircle, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

interface ContactFormProps {
  onMessageSubmit: (message: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>) => void;
  language: 'en' | 'ru';
}

export default function ContactForm({ onMessageSubmit, language }: ContactFormProps) {
  const services = language === 'en' ? SERVICES_EN : SERVICES_RU;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: services[0].title,
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync selected service type if language changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      serviceType: services[0].title
    }));
  }, [language, services]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = language === 'en' 
        ? 'Please enter your full name' 
        : 'Пожалуйста, введите ваше имя';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = language === 'en' 
        ? 'Please enter your email address' 
        : 'Пожалуйста, введите электронную почту';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = language === 'en' 
        ? 'Invalid email address format' 
        : 'Некорректный формат адреса почты';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = language === 'en' 
        ? 'Please describe your project details' 
        : 'Пожалуйста, расскажите немного о вашем проекте';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate premium construction firm response delay (1.2s)
    setTimeout(() => {
      onMessageSubmit({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        serviceType: formData.serviceType,
        message: formData.message
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        serviceType: services[0].title,
        message: ''
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#1A1A1A] text-[#F5F2ED] relative overflow-hidden">
      {/* Background visual textures */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#5A5A40]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Info Side */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-white/20"></span>
              <span className="font-sans-display text-[10px] uppercase tracking-[0.25em] text-[#5A5A40] font-bold">
                {language === 'en' ? 'Get in Touch' : 'Обсудить Проект'}
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight text-[#F5F2ED] mb-6 italic">
              {language === 'en' ? 'Start a Conversation' : 'Начать диалог'}
            </h2>
            <p className="font-sans text-white/60 text-xs md:text-sm leading-relaxed font-light mb-10">
              {language === 'en' ? (
                'Every structurally sound project begins with a conversation. Tell us about your building goals, structural concerns, or site location, and we will guide you through the process step-by-step.'
              ) : (
                'Каждое надежное сотрудничество начинается с доверительного диалога. Расскажите нам о ваших целях, идеях или объекте, и наш ведущий инженер предложит оптимальные решения.'
              )}
            </p>

            {/* Direct contact details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-none shrink-0 border border-white/10">
                  <Mail className="w-4 h-4 text-[#5A5A40]" />
                </div>
                <div>
                  <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] font-bold block">
                    {language === 'en' ? 'Email Us' : 'Напишите нам'}
                  </span>
                  <a href="mailto:banuart.llc@gmail.com" className="text-sm font-light text-white hover:text-[#5A5A40] transition-colors">
                    banuart.llc@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-none shrink-0 border border-white/10">
                  <Phone className="w-4 h-4 text-[#5A5A40]" />
                </div>
                <div>
                  <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] font-bold block">
                    {language === 'en' ? 'Call Us' : 'Позвоните нам'}
                  </span>
                  <a href="tel:425-625-9161" className="text-sm font-light text-white hover:text-[#5A5A40] transition-colors">
                    425-625-9161
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-none shrink-0 border border-white/10">
                  <Clock className="w-4 h-4 text-[#5A5A40]" />
                </div>
                <div>
                  <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] font-bold block">
                    {language === 'en' ? 'Office Hours' : 'Время работы'}
                  </span>
                  <span className="text-sm font-light text-white/80">
                    {language === 'en' 
                      ? 'Mon — Sat: 8:00 AM — 5:00 PM (PST / Pacific Time)' 
                      : 'Пн — Сб: 08:00 — 17:00 (PST / Тихоокеанское время)'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7" id="form-container">
            {isSubmitted ? (
              <div className="bg-white/5 border border-white/10 p-8 md:p-12 text-center rounded-none animate-scale-up" id="success-message">
                <div className="w-16 h-16 bg-white/10 text-white flex items-center justify-center rounded-none mx-auto mb-6 border border-white/15">
                  <Check className="w-8 h-8 text-neutral-100 stroke-[2.5]" />
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-light tracking-tight text-white mb-4">
                  {language === 'en' ? 'Inquiry Submitted Successfully' : 'Заявка успешно отправлена'}
                </h3>
                <p className="font-sans text-white/70 text-xs md:text-sm leading-relaxed font-light mb-8 max-w-md mx-auto">
                  {language === 'en' 
                    ? 'Thank you for contacting BaNuArt. Our principal engineer will review your structural requirements and follow up with you within 2 business hours.'
                    : 'Спасибо за ваше обращение в BaNuArt. Наш ведущий инженер-строитель изучит детали и свяжется с вами в течение 2 часов.'}
                </p>
                <div className="h-[1px] bg-white/10 my-6" />
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="inline-flex items-center gap-2 text-[10px] font-sans-display font-bold uppercase tracking-[0.2em] text-white hover:text-[#5A5A40] transition-colors"
                >
                  {language === 'en' ? 'Submit another inquiry' : 'Отправить новое сообщение'} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" id="client-intake-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label htmlFor="form-name" className="block text-[10px] font-sans-display uppercase tracking-[0.15em] text-white/70 mb-2 font-bold">
                      {language === 'en' ? 'Your Name' : 'Ваше имя'} <span className="text-[#5A5A40]">*</span>
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder={language === 'en' ? 'John Doe' : 'Иван Иванов'}
                      className={`w-full bg-transparent border ${
                        errors.name ? 'border-red-400' : 'border-white/15 hover:border-white/25 focus:border-[#5A5A40]'
                      } px-4 py-3.5 text-sm text-[#F5F2ED] rounded-none placeholder-white/20 transition-colors focus:outline-none`}
                    />
                    {errors.name && (
                      <span className="text-xs text-red-400 flex items-center gap-1.5 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="form-email" className="block text-[10px] font-sans-display uppercase tracking-[0.15em] text-white/70 mb-2 font-bold">
                      {language === 'en' ? 'Email Address' : 'Электронная почта'} <span className="text-[#5A5A40]">*</span>
                    </label>
                    <input
                      type="email"
                      id="form-email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder={language === 'en' ? 'john@example.com' : 'ivan@example.com'}
                      className={`w-full bg-transparent border ${
                        errors.email ? 'border-red-400' : 'border-white/15 hover:border-white/25 focus:border-[#5A5A40]'
                      } px-4 py-3.5 text-sm text-[#F5F2ED] rounded-none placeholder-white/20 transition-colors focus:outline-none`}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-400 flex items-center gap-1.5 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div>
                    <label htmlFor="form-phone" className="block text-[10px] font-sans-display uppercase tracking-[0.15em] text-white/70 mb-2 font-bold">
                      {language === 'en' ? 'Phone Number (Optional)' : 'Телефон (необязательно)'}
                    </label>
                    <input
                      type="text"
                      id="form-phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={language === 'en' ? '425-555-0199' : '+7 (999) 000-00-00'}
                      className="w-full bg-transparent border border-white/15 hover:border-white/25 focus:border-[#5A5A40] px-4 py-3.5 text-sm text-[#F5F2ED] rounded-none placeholder-white/20 transition-colors focus:outline-none"
                    />
                  </div>

                  {/* Company/Location field */}
                  <div>
                    <label htmlFor="form-company" className="block text-[10px] font-sans-display uppercase tracking-[0.15em] text-white/70 mb-2 font-bold">
                      {language === 'en' ? 'Location / Company (Optional)' : 'Город / Компания (необязательно)'}
                    </label>
                    <input
                      type="text"
                      id="form-company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder={language === 'en' ? 'Seattle, WA' : 'г. Сиэтл'}
                      className="w-full bg-transparent border border-white/15 hover:border-white/25 focus:border-[#5A5A40] px-4 py-3.5 text-sm text-[#F5F2ED] rounded-none placeholder-white/20 transition-colors focus:outline-none"
                    />
                  </div>
                </div>

                {/* Service Type Selection */}
                <div>
                  <label htmlFor="form-service" className="block text-[10px] font-sans-display uppercase tracking-[0.15em] text-white/70 mb-2 font-bold">
                    {language === 'en' ? 'Which service do you require?' : 'Какая услуга вас интересует?'}
                  </label>
                  <select
                    id="form-service"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full bg-[#1A1A1A] border border-white/15 hover:border-white/25 focus:border-[#5A5A40] px-4 py-3.5 text-sm text-[#F5F2ED] rounded-none transition-colors focus:outline-none"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title} className="bg-[#1A1A1A] text-[#F5F2ED]">
                        {s.title}
                      </option>
                    ))}
                    <option value={language === 'en' ? 'Complete Turnkey Project' : 'Комплексный ремонт фундамента под ключ'} className="bg-[#1A1A1A] text-[#F5F2ED]">
                      {language === 'en' ? 'Complete Turnkey Project' : 'Комплексный ремонт фундамента под ключ'}
                    </option>
                    <option value={language === 'en' ? 'Other' : 'Другое'} className="bg-[#1A1A1A] text-[#F5F2ED]">
                      {language === 'en' ? 'Other' : 'Другой запрос'}
                    </option>
                  </select>
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="form-message" className="block text-[10px] font-sans-display uppercase tracking-[0.15em] text-white/70 mb-2 font-bold">
                    {language === 'en' ? 'Project Details' : 'Детали проекта'} <span className="text-[#5A5A40]">*</span>
                  </label>
                  <textarea
                    id="form-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    placeholder={language === 'en' 
                      ? 'Describe your project, approximate structure dimensions, timeline or specific foundation issues...' 
                      : 'Опишите ваши задачи, примерные размеры объекта, сроки или пожелания...'}
                    className={`w-full bg-transparent border ${
                      errors.message ? 'border-red-400' : 'border-white/15 hover:border-white/25 focus:border-[#5A5A40]'
                    } px-4 py-3.5 text-sm text-[#F5F2ED] rounded-none placeholder-white/20 transition-colors focus:outline-none resize-y`}
                  />
                  {errors.message && (
                    <span className="text-xs text-red-400 flex items-center gap-1.5 mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto flex items-center justify-center gap-3.5 px-8 py-4 bg-[#F5F2ED] hover:bg-[#5A5A40] hover:text-white text-[#1A1A1A] rounded-none text-[10px] font-sans-display font-bold tracking-[0.2em] uppercase transition-all duration-300 transform active:scale-98 disabled:opacity-50"
                  id="btn-submit-contact"
                >
                  {isSubmitting 
                    ? (language === 'en' ? 'Submitting...' : 'Отправка...') 
                    : (language === 'en' ? 'Send Inquiry' : 'Отправить запрос')}
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
