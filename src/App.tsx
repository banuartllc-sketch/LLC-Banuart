import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ServicesSection from './components/ServicesSection';
import SpecsSection from './components/SpecsSection';
import PortfolioSection from './components/PortfolioSection';
import CoverageSection from './components/CoverageSection';
import ContactForm from './components/ContactForm';
import AdminInbox from './components/AdminInbox';
import Chatbot from './components/Chatbot';
import Logo from './components/Logo';
import { 
  SERVICES_EN, 
  SERVICES_RU, 
  TESTIMONIALS_EN, 
  TESTIMONIALS_RU, 
  FAQS_EN, 
  FAQS_RU 
} from './data';
import { ContactMessage } from './types';
import {
  ArrowDown,
  Sparkles,
  Award,
  Users2,
  Briefcase,
  ChevronDown,
  Instagram,
  Facebook,
  Linkedin,
  Settings,
  ShieldCheck
} from 'lucide-react';

const INITIAL_LEADS_RU: ContactMessage[] = [
  {
    id: 'lead-demo-1',
    name: 'Алина Соколова',
    email: 'alina.sokolova@gmail.com',
    company: 'г. Вырица',
    phone: '+7 (911) 456-78-90',
    serviceType: 'Подъем домов',
    message: 'Добрый день! У нас деревянный брусовый дом размером 8х9 метров. Нижний венец пришел в негодность, с южной стороны дом сильно просел, заклинило входную дверь. Хотим синхронно поднять дом на домкратах, заменить гнилые венцы на лиственницу и устроить под ним новую монолитную плиту. Интересует примерная стоимость работ и свободные даты для замера.',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    status: 'new'
  },
  {
    id: 'lead-demo-2',
    name: 'Григорий Волков',
    email: 'g.volkov@yandex.ru',
    company: 'г. Истра',
    phone: '+7 (903) 123-45-67',
    serviceType: 'Дренажные системы',
    message: 'Приветствую, команда BanuArt! Нам требуется сделать профессиональный пристенный дренаж фундамента и гидроизоляцию стен цокольного этажа загородного коттеджа. Весной в подполе скапливается сырость и влага, появился запах плесени. Фундамент — ленточный железобетонный, периметр 10х12 метров, глубина заложения около 1.8м. Жду вашего звонка.',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    status: 'read'
  }
];

const INITIAL_LEADS_EN: ContactMessage[] = [
  {
    id: 'lead-demo-1',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@gmail.com',
    company: 'Bellevue, WA',
    phone: '425-555-0142',
    serviceType: 'House Lifting & Leveling',
    message: 'Hello! We own a craftsman home in Bellevue, WA. The crawlspace post-and-pier foundation has settled on the east side by about 3.5 inches, causing the kitchen doors and windows to stick. We want to lift the house hydraulically, replace decayed wood beams, and install a new concrete stem wall foundation. Looking for an estimate.',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    status: 'new'
  },
  {
    id: 'lead-demo-2',
    name: 'Robert Miller',
    email: 'r.miller@outlook.com',
    company: 'Tacoma, WA',
    phone: '253-555-0187',
    serviceType: 'Drainage & Waterproofing',
    message: 'Greetings BaNuArt! We need a professional crawlspace exterior French drain system installed at our residential property in Tacoma. During heavy rains, water accumulates in our crawlspace. Looking forward to your call.',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    status: 'read'
  }
];

export default function App() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isAdminVisible, setIsAdminVisible] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  
  // Initialize language from storage or default to primary 'en'
  const [language, setLanguage] = useState<'en' | 'ru'>(() => {
    const saved = localStorage.getItem('banuart_lang');
    return (saved === 'en' || saved === 'ru') ? saved : 'en';
  });

  const services = language === 'en' ? SERVICES_EN : SERVICES_RU;
  const testimonials = language === 'en' ? TESTIMONIALS_EN : TESTIMONIALS_RU;
  const faqs = language === 'en' ? FAQS_EN : FAQS_RU;

  // Persist language setting
  useEffect(() => {
    localStorage.setItem('banuart_lang', language);
  }, [language]);

  // Load and sync leads with localStorage
  useEffect(() => {
    const stored = localStorage.getItem('banuart_leads');
    if (stored) {
      try {
        setMessages(JSON.parse(stored));
      } catch (e) {
        setMessages(language === 'en' ? INITIAL_LEADS_EN : INITIAL_LEADS_RU);
      }
    } else {
      const defaults = language === 'en' ? INITIAL_LEADS_EN : INITIAL_LEADS_RU;
      setMessages(defaults);
      localStorage.setItem('banuart_leads', JSON.stringify(defaults));
    }
  }, [language]);

  const saveLeads = (newLeads: ContactMessage[]) => {
    setMessages(newLeads);
    localStorage.setItem('banuart_leads', JSON.stringify(newLeads));
  };

  const handleMessageSubmit = (newMsgData: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>) => {
    const newLead: ContactMessage = {
      ...newMsgData,
      id: `lead-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    saveLeads([newLead, ...messages]);
    setIsAdminVisible(true);
  };

  const handleMarkRead = (id: string) => {
    const updated = messages.map(m => m.id === id ? { ...m, status: 'read' as const } : m);
    saveLeads(updated);
  };

  const handleMarkReplied = (id: string) => {
    const updated = messages.map(m => m.id === id ? { ...m, status: 'replied' as const } : m);
    saveLeads(updated);
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messages.filter(m => m.id !== id);
    saveLeads(updated);
  };

  const handleAddSampleLead = () => {
    if (language === 'en') {
      const names = ['David Wilson', 'Emily Davis', 'Thomas Clark', 'Jessica Martinez'];
      const locations = ['Seattle, WA', 'Kirkland, WA', 'Tacoma, WA', 'Everett, WA'];
      const phones = ['425-555-0120', '206-555-3344', '360-555-9876', '253-555-1212'];
      const sampleServices = SERVICES_EN.map(s => s.title).concat(['Complete Turnkey Foundation Repair']);
      const texts = [
        'Hi there! I am interested in getting a quote to lift our wood-framed home in Kirkland by about 24 inches to replace rotten sill plates.',
        'Hello. We have mold odors and wet standing water in our Tacoma crawlspace. Need a full paroplenka crawlspace encapsulation estimate.',
        'Our foundation stem wall is showing diagonal cracks and concrete spalling near Everett. We need an inspection and structural review.',
        'Requesting a French drain system design and yard grading estimate to divert surface water away from our foundation in North Seattle.'
      ];

      const idx = Math.floor(Math.random() * names.length);
      const newLead: ContactMessage = {
        id: `lead-sample-${Date.now()}`,
        name: names[idx],
        email: `${names[idx].split(' ')[1].toLowerCase()}@example.com`,
        company: locations[idx],
        phone: phones[idx],
        serviceType: sampleServices[idx % sampleServices.length],
        message: texts[idx],
        createdAt: new Date().toISOString(),
        status: 'new'
      };
      saveLeads([newLead, ...messages]);
    } else {
      const names = ['Дмитрий Карпов', 'Елена Коваленко', 'Константин Белов', 'Мария Орлова'];
      const companies = ['г. Сергиев Посад', 'г. Зеленогорск', 'г. Истра', 'г. Приозерск'];
      const phones = ['+7 (921) 888-77-66', '+7 (905) 555-44-33', '+7 (916) 111-22-33', '+7 (999) 333-22-11'];
      const sampleServices = SERVICES_RU.map(s => s.title).concat(['Комплексный ремонт фундамента']);
      const texts = [
        'Здравствуйте! Нужно поднять деревянный сруб на 60 см и заменить нижние три венца. Фундамент бутовый, требует заливки новой ленты.',
        'Добрый день. В подполье коттеджа каждую весну стоит сырость. Требуется сделать капсулирование пароизоляцией и установить регулируемые опорные столбы.',
        'Требуется срочное усиление ленточного фундамента под двухэтажным кирпичным домом. Пошли трещины по фасаду. Ждем вашего специалиста на экспертизу.',
        'Интересует устройство глубинного дренажа вокруг дома и монтаж водоотводного колодца с насосной станцией. Участок заболочен.'
      ];

      const idx = Math.floor(Math.random() * names.length);
      const newLead: ContactMessage = {
        id: `lead-sample-${Date.now()}`,
        name: names[idx],
        email: `${names[idx].split(' ')[1].toLowerCase()}@example.com`,
        company: companies[idx],
        phone: phones[idx],
        serviceType: sampleServices[idx % sampleServices.length],
        message: texts[idx],
        createdAt: new Date().toISOString(),
        status: 'new'
      };
      saveLeads([newLead, ...messages]);
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleAdmin = () => {
    setIsAdminVisible(!isAdminVisible);
    if (!isAdminVisible) {
      setTimeout(() => {
        const adminSec = document.getElementById('admin-inbox');
        if (adminSec) adminSec.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const unreadCount = messages.filter(m => m.status === 'new').length;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white" id="app-root">
      
      {/* Header */}
      <Header
        language={language}
        setLanguage={setLanguage}
        onContactClick={scrollToContact}
        onAdminClick={toggleAdmin}
        adminCount={unreadCount}
      />

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[95vh] flex items-center justify-center pt-24 px-6 md:px-12 bg-[#1A1A1A] text-white overflow-hidden" id="hero">
          {/* Background image overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/src/assets/images/banuart_hero_construction_1783181227906.jpg"
              alt="Banuart Hero Background"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-20 scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/90 via-[#1A1A1A]/80 to-[#1A1A1A]" />
          </div>

          <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
            {/* Subtle bilingual tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#5A5A40]/85 backdrop-blur-md rounded-none border border-white/10 mb-8 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-[#F5F2ED]" />
              <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#F5F2ED] font-bold">
                {language === 'en' 
                  ? 'HOUSE LIFTING • FOUNDATIONS • CRAWLSPACE ENCAPSULATION • DRAINAGE' 
                  : 'ПОДЪЕМ ДОМОВ • ФУНДАМЕНТЫ • КАПСУЛИРОВАНИЕ ПОДПОЛИЙ • ДРЕНАЖ'}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#F5F2ED] max-w-4xl leading-[1.15] mb-8 animate-fade-in">
              {language === 'en' ? (
                <>Engineered House Lifting & <br />Professional <span className="font-light italic text-[#F5F2ED]/90">Foundation Repair</span></>
              ) : (
                <>Профессиональный подъем домов<br /> и ремонт <span className="font-light italic text-[#F5F2ED]/90">любых фундаментов</span></>
              )}
            </h1>

            {/* Subtitle */}
            <p className="font-sans text-[#F5F2ED]/70 text-base md:text-lg font-light leading-relaxed max-w-2xl mb-12">
              {language === 'en' ? (
                'Unified hydraulic structural lifting, crawlspace stabilization, and moisture encapsulation across Washington State. Licensed, bonded, insured, and backed by a 5-year warranty.'
              ) : (
                'Проектирование и устройство новых монолитных оснований, капитальное усиление конструкций, глубинный дренаж и герметичное капсулирование подполий. Официальный договор и гарантия до 5 лет.'
              )}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md">
              <button
                onClick={scrollToContact}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-[#5A5A40] hover:text-white text-[#1A1A1A] text-[10px] font-sans-display font-bold uppercase tracking-wider rounded-none transition-all duration-300"
                id="btn-hero-cta"
              >
                {language === 'en' ? 'Get a Free Estimate' : 'Обсудить проект'}
              </button>
              <a
                href="#services"
                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-white hover:bg-white/5 text-white text-[10px] font-sans-display font-bold uppercase tracking-wider rounded-none transition-all duration-300 text-center"
              >
                {language === 'en' ? 'Our Services' : 'Посмотреть услуги'}
              </a>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity">
              <span className="text-[8px] font-sans-display tracking-[0.25em] uppercase text-[#F5F2ED]/60">
                {language === 'en' ? 'Scroll Down' : 'Листайте вниз'}
              </span>
              <ArrowDown className="w-4 h-4 animate-bounce text-[#F5F2ED]/60" />
            </div>
          </div>
        </section>


        {/* ABOUT & STATS SECTION */}
        <section id="about" className="py-24 bg-white border-b border-[#1A1A1A]/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              
              {/* Left description column */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-[1px] w-8 bg-[#5A5A40]"></span>
                  <span className="font-sans-display text-[10px] uppercase tracking-[0.2em] text-[#5A5A40] font-bold">
                    {language === 'en' ? 'About Banuart LLC' : 'О бюро Banuart'}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight text-[#1A1A1A] mb-8 leading-tight">
                  {language === 'en' 
                    ? 'Engineering Excellence & Uncompromising Structural Execution' 
                    : 'Профессиональное видение и бескомпромиссная реализация'}
                </h2>
                
                <div className="space-y-6 font-sans text-[#1A1A1A]/70 text-sm md:text-base font-light leading-relaxed">
                  {language === 'en' ? (
                    <>
                      <p>
                        Banuart LLC represents the highest tier of structural construction responsibility and specialized engineering expertise in Washington State. Our certified portfolio covers a comprehensive spectrum of professional structural services designed to protect, elevate, and secure residential structures:
                      </p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs font-medium text-[#1A1A1A]/85 list-disc pl-4 my-4">
                        <li>Foundation Construction & Repair</li>
                        <li>Drainage Systems (French Drain, Downspout, Storm Connection)</li>
                        <li>House Lifting & Precision Leveling</li>
                        <li>Crawl Space Repair & Encapsulation</li>
                        <li>Structural Beam & Post Replacement</li>
                        <li>Concrete Work (Slabs, Footings, Foundations)</li>
                        <li>Excavation & Site Preparation</li>
                        <li>Structural Reinforcement</li>
                        <li>Fence & Retaining Wall Installation</li>
                      </ul>
                      <p>
                        Since our founding, we have focused on complex structural leveling, crawlspace reconstruction, and foundation stabilization projects, saving homes from settlement failures and extending their life for generations. Our team consists of seasoned structural professionals, experienced operators, and highly-trained technicians.
                      </p>
                      <p className="border-l-2 border-l-[#5A5A40] pl-6 italic text-[#1A1A1A]/80 font-display text-lg">
                        “Every building deserves a safe, level, and durable foundation. We tackle the most challenging settling and moisture-damaged properties, restoring structure and peace of mind with absolute mathematical accuracy.”
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        BanuArt — это сплав высочайшей строительной ответственности и глубокой инженерной экспертизы в штате Вашингтон. Наше сертифицированное портфолио включает полный спектр профессиональных услуг по восстановлению, подъему и укреплению жилых зданий:
                      </p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs font-medium text-[#1A1A1A]/85 list-disc pl-4 my-4">
                        <li>Строительство и ремонт фундаментов</li>
                        <li>Дренажные системы (французский дренаж, ливневка, подключение к штормовой сети)</li>
                        <li>Подъем домов и точное выравнивание</li>
                        <li>Ремонт и капсулирование подполий (Crawlspace)</li>
                        <li>Замена несущих балок и опорных столбов</li>
                        <li>Бетонные работы (плиты, подушки, фундаменты)</li>
                        <li>Разработка грунта и подготовка участков</li>
                        <li>Конструктивное усиление рам и стен</li>
                        <li>Профессиональная установка заборов и подпорных стен</li>
                      </ul>
                      <p>
                        С момента основания мы ориентируемся на проведение сложных конструктивных работ, которые спасают загородные дома от деформаций, продлевая их службу на десятилетия. Наша команда состоит из опытных инженеров-строителей, геодезистов и высококвалифицированных монтажников.
                      </p>
                      <p className="border-l-2 border-l-[#5A5A40] pl-6 italic text-[#1A1A1A]/80 font-display text-lg">
                        «Каждый дом заслуживает надежного основания. Мы беремся за самые сложные аварийные случаи, возвращая зданиям стабильность и долговечность с математической точностью.»
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* Right Column: Stats & Founder Showcase */}
              <div className="lg:col-span-5 space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6 bg-[#F5F2ED] p-8 md:p-10 border border-[#1A1A1A]/10 rounded-none">
                  
                  {/* Stat 1 */}
                  <div className="flex flex-col">
                    <div className="w-10 h-10 bg-white border border-[#1A1A1A]/10 rounded-none flex items-center justify-center mb-4">
                      <Briefcase className="w-5 h-5 text-[#5A5A40]" />
                    </div>
                    <span className="font-display text-3xl md:text-4xl font-light tracking-tight text-[#1A1A1A]">3</span>
                    <span className="font-sans-display text-[9px] text-[#5A5A40] uppercase tracking-widest font-bold mt-2">
                      {language === 'en' ? 'Houses Elevated' : 'Поднятых домов'}
                    </span>
                  </div>

                  {/* Stat 2 */}
                  <div className="flex flex-col">
                    <div className="w-10 h-10 bg-white border border-[#1A1A1A]/10 rounded-none flex items-center justify-center mb-4">
                      <Users2 className="w-5 h-5 text-[#5A5A40]" />
                    </div>
                    <span className="font-display text-3xl md:text-4xl font-light tracking-tight text-[#1A1A1A]">50+</span>
                    <span className="font-sans-display text-[9px] text-[#5A5A40] uppercase tracking-widest font-bold mt-2">
                      {language === 'en' ? 'Foundations Repaired' : 'Отремонтированных фундаментов'}
                    </span>
                  </div>

                  {/* Stat 3 */}
                  <div className="flex flex-col">
                    <div className="w-10 h-10 bg-white border border-[#1A1A1A]/10 rounded-none flex items-center justify-center mb-4">
                      <Award className="w-5 h-5 text-[#5A5A40]" />
                    </div>
                    <span className="font-display text-2xl md:text-3xl font-light tracking-tight text-[#1A1A1A]">
                      {language === 'en' ? 'Since 2024' : 'С 2024 г.'}
                    </span>
                    <span className="font-sans-display text-[9px] text-[#5A5A40] uppercase tracking-widest font-bold mt-2">
                      {language === 'en' ? 'Industry Experience' : 'Опыта на рынке'}
                    </span>
                  </div>

                  {/* Stat 4 */}
                  <div className="flex flex-col">
                    <div className="w-10 h-10 bg-white border border-[#1A1A1A]/10 rounded-none flex items-center justify-center mb-4">
                      <ShieldCheck className="w-5 h-5 text-[#5A5A40]" />
                    </div>
                    <span className="font-display text-3xl md:text-4xl font-light tracking-tight text-[#1A1A1A]">100%</span>
                    <span className="font-sans-display text-[9px] text-[#5A5A40] uppercase tracking-widest font-bold mt-2">
                      {language === 'en' ? 'Quality & Bonded' : 'Гарантия качества'}
                    </span>
                  </div>

                </div>

                {/* Founder Showcase Card */}
                <div className="bg-[#F5F2ED]/40 border border-[#1A1A1A]/10 p-6 md:p-8 rounded-none transition-all hover:border-[#5A5A40]/30 duration-300">
                  <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                    {/* Portrait Image */}
                    <div className="w-28 h-36 shrink-0 border border-[#1A1A1A]/15 bg-white overflow-hidden relative shadow-sm">
                      <img
                        src="/src/assets/images/chyngyz_portrait_1783186897779.jpg"
                        alt="Chyngyz Rakhatbek Uulu"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-all duration-500 scale-102"
                      />
                    </div>

                    {/* Bio info */}
                    <div className="flex-grow text-center sm:text-left">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#5A5A40]/10 border border-[#5A5A40]/20 rounded-none mb-3">
                        <span className="text-[8px] font-sans-display uppercase tracking-widest text-[#5A5A40] font-bold">
                          {language === 'en' ? 'FOUNDER & OWNER' : 'ОСНОВАТЕЛЬ И ВЛАДЕЛЕЦ'}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-medium text-[#1A1A1A] leading-tight mb-3">
                        {language === 'en' ? 'Chyngyz Rakhatbek Uulu' : 'Чынгыз Рахатбек уулу'}
                      </h3>
                      <p className="font-sans text-xs text-[#1A1A1A]/70 font-light leading-relaxed">
                        {language === 'en' 
                          ? 'With over 25 years of hands-on structural construction and heavy engineering experience, Chyngyz is a certified builder with a degree in civil engineering who leads BaNuArt LLC with a rigorous commitment to safety, mathematical precision, and durability.'
                          : 'Обладая более чем 25-летним практическим опытом работы в сфере сложного капитального строительства и инженерных решений, Чынгыз является дипломированным строителем с высшим строительным образованием. Он лично руководит проектами Banuart LLC, гарантируя высочайший уровень надежности.'}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>


        {/* SERVICES SECTION */}
        <ServicesSection language={language} />


        {/* ENGINEERING SPECS SECTION */}
        <SpecsSection language={language} />


        {/* PORTFOLIO SECTION */}
        <PortfolioSection language={language} />


        {/* COVERAGE MAP SECTION */}
        <CoverageSection language={language} />


        {/* TESTIMONIALS SECTION */}
        <section id="testimonials" className="py-24 bg-[#F5F2ED] border-y border-[#1A1A1A]/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            
            {/* Header */}
            <div className="max-w-xl mb-16">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-8 bg-[#5A5A40]"></span>
                <span className="font-sans-display text-[10px] uppercase tracking-[0.2em] text-[#5A5A40] font-bold">
                  {language === 'en' ? 'Voices of Trust' : 'Голоса Доверия'}
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight text-[#1A1A1A] mb-4">
                {language === 'en' ? 'What Our Clients Say' : 'Отзывы партнеров'}
              </h2>
              <p className="font-sans text-[#1A1A1A]/70 text-sm md:text-base leading-relaxed font-light">
                {language === 'en' 
                  ? 'We take pride in building structural safety and lasting relationships. Hear from homeowners and builders across WA State.' 
                  : 'Мы гордимся долгосрочными отношениями с нашими клиентами. Прочтите мнения людей, которые доверили нам свои самые важные активы.'}
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  id={`testimonial-${t.id}`}
                  className="bg-white border border-[#1A1A1A]/10 p-8 rounded-none flex flex-col justify-between transition-all hover:border-[#5A5A40]/30 duration-300"
                >
                  <div>
                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-5">
                      {[...Array(t.rating)].map((_, i) => (
                        <span key={i} className="text-[#5A5A40] text-sm font-bold">★</span>
                      ))}
                    </div>
                    {/* Quote */}
                    <p className="font-sans text-[#1A1A1A]/80 text-xs md:text-sm leading-relaxed italic font-light mb-6">
                      “{t.quote}”
                    </p>
                  </div>

                  {/* Profile */}
                  <div className="pt-6 border-t border-[#1A1A1A]/10 mt-auto flex items-center gap-3">
                    {/* Initials Placeholder */}
                    <div className="w-10 h-10 bg-[#1A1A1A] rounded-none flex items-center justify-center text-[#F5F2ED] text-xs font-bold font-mono">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-semibold text-[#1A1A1A]">
                        {t.name}
                      </h4>
                      <p className="font-sans text-[11px] text-[#5A5A40] font-light">
                        {t.role}, <span className="font-semibold">{t.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* FAQ SECTION */}
        <section id="faq" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              
              {/* FAQ Left Column */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-[1px] w-8 bg-[#5A5A40]"></span>
                  <span className="font-sans-display text-[10px] uppercase tracking-[0.2em] text-[#5A5A40] font-bold">
                    {language === 'en' ? 'Questions & Answers' : 'Вопросы и Ответы'}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight text-[#1A1A1A] mb-6 leading-tight">
                  {language === 'en' ? 'Frequently Asked Questions' : 'Часто задаваемые вопросы'}
                </h2>
                <p className="font-sans text-[#1A1A1A]/70 text-sm md:text-base leading-relaxed font-light mb-10">
                  {language === 'en' 
                    ? 'We believe in full transparency. If you have specific structural concerns, our team is always ready to consult with you via phone or personal site assessment.' 
                    : 'Мы ценим прозрачность в отношениях с заказчиками. Если у вас возникли дополнительные вопросы, наша команда всегда готова подробно проконсультировать вас в рамках личной встречи или звонка.'}
                </p>
                <button
                  onClick={scrollToContact}
                  className="px-6 py-3.5 bg-[#1A1A1A] hover:bg-[#5A5A40] text-white text-[10px] font-sans-display font-bold uppercase tracking-wider rounded-none transition-colors"
                >
                  {language === 'en' ? 'Request a Free Quote' : 'Задать свой вопрос'}
                </button>
              </div>

              {/* FAQ Accordion Column */}
              <div className="lg:col-span-7 space-y-4" id="faq-accordion">
                {faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      id={`faq-item-${faq.id}`}
                      className="border-b border-[#1A1A1A]/10 pb-4 transition-all"
                    >
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full flex items-center justify-between text-left py-4 focus:outline-none group"
                      >
                        <span className="font-display text-base md:text-lg font-light text-[#1A1A1A] group-hover:text-[#5A5A40] transition-colors">
                          {faq.question}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-[#5A5A40] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#1A1A1A]' : ''
                        }`} />
                      </button>

                      {isOpen && (
                        <div className="pt-2 pb-4 text-[#1A1A1A]/70 text-xs md:text-sm font-light leading-relaxed animate-fade-in">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        </section>


        {/* CONTACT FORM */}
        <ContactForm onMessageSubmit={handleMessageSubmit} language={language} />


        {/* ADMIN LEADS INBOX */}
        {isAdminVisible && (
          <AdminInbox
            messages={messages}
            onMarkRead={handleMarkRead}
            onMarkReplied={handleMarkReplied}
            onDelete={handleDeleteMessage}
            onAddSample={handleAddSampleLead}
            language={language}
          />
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-[#1A1A1A] text-neutral-400 py-16 border-t border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Top block */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 pb-12 border-b border-white/10">
            
            {/* Logo, text */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <Logo className="w-8 h-8 text-[#F5F2ED]" />
                <span className="font-display text-lg font-bold tracking-[0.15em] text-[#F5F2ED] uppercase">
                  BaNuArt LLC
                </span>
              </div>
              <p className="font-sans text-neutral-400 text-xs leading-relaxed max-w-sm font-light mb-6">
                {language === 'en' 
                  ? 'High-technology computerized house lifting, structural foundation repairs, crawlspace vapor barrier encapsulation, and French drainage design in Washington State.' 
                  : 'Высокотехнологичный подъем домов, капитальный ремонт фундаментов, укладка профессиональных дренажных систем и санация подполий с гарантией.'}
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="hover:text-[#F5F2ED] transition-colors" aria-label="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="hover:text-[#F5F2ED] transition-colors" aria-label="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="hover:text-[#F5F2ED] transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Navigation links */}
            <div>
              <h4 className="font-sans-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F2ED] mb-5">
                {language === 'en' ? 'Navigation' : 'Навигация'}
              </h4>
              <ul className="space-y-3.5 text-xs font-light">
                <li><a href="#about" className="hover:text-[#F5F2ED] transition-colors">{language === 'en' ? 'About Us' : 'О бюро'}</a></li>
                <li><a href="#services" className="hover:text-[#F5F2ED] transition-colors">{language === 'en' ? 'Our Services' : 'Наши услуги'}</a></li>
                <li><a href="#portfolio" className="hover:text-[#F5F2ED] transition-colors">{language === 'en' ? 'Case Studies' : 'Портфолио'}</a></li>
                <li><a href="#testimonials" className="hover:text-[#F5F2ED] transition-colors">{language === 'en' ? 'Testimonials' : 'Отзывы клиентов'}</a></li>
                <li><a href="#faq" className="hover:text-[#F5F2ED] transition-colors">{language === 'en' ? 'FAQ' : 'Вопросы и ответы'}</a></li>
              </ul>
            </div>

            {/* Actions/Contact */}
            <div>
              <h4 className="font-sans-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F2ED] mb-5">
                {language === 'en' ? 'Administration' : 'Инструменты'}
              </h4>
              <ul className="space-y-3.5 text-xs font-light">
                <li>
                  <button
                    onClick={toggleAdmin}
                    className="flex items-center gap-1.5 hover:text-[#F5F2ED] transition-colors text-left focus:outline-none text-neutral-400 animate-pulse-subtle"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#5A5A40]" />
                    {language === 'en' ? 'Leads Inbox' : 'Панель лидов'} {unreadCount > 0 ? `(${unreadCount} ${language === 'en' ? 'new' : 'новых'})` : ''}
                  </button>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F5F2ED] transition-colors block">
                    {language === 'en' ? 'Free Estimate Quote' : 'Заказать консультацию'}
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom block */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-neutral-500">
            <p>© {new Date().getFullYear()} Banuart LLC. {language === 'en' ? 'All rights reserved.' : 'Все права защищены.'}</p>
            <div className="flex gap-6 font-light">
              <a href="#" className="hover:text-[#F5F2ED] transition-colors">{language === 'en' ? 'Privacy Policy' : 'Политика конфиденциальности'}</a>
              <a href="#" className="hover:text-[#F5F2ED] transition-colors">{language === 'en' ? 'Terms of Service' : 'Пользовательское соглашение'}</a>
            </div>
          </div>

        </div>
      </footer>

      {/* FLOATING INTERACTIVE CHATBOT */}
      <Chatbot language={language} />

    </div>
  );
}
