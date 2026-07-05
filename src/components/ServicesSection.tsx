import React, { useState } from 'react';
import { SERVICES_EN, SERVICES_RU } from '../data';
import { Service } from '../types';
import { 
  Hammer, 
  Wrench, 
  ArrowUpFromLine, 
  Waves, 
  HardHat, 
  Fence, 
  Trash2, 
  Construction, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2 
} from 'lucide-react';

interface ServicesSectionProps {
  language: 'en' | 'ru';
}

export default function ServicesSection({ language }: ServicesSectionProps) {
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const services = language === 'en' ? SERVICES_EN : SERVICES_RU;

  const getIcon = (name: string) => {
    switch (name) {
      case 'Hammer':
        return <Hammer className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      case 'ArrowUpFromLine':
        return <ArrowUpFromLine className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      case 'Waves':
        return <Waves className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      case 'HardHat':
        return <HardHat className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      case 'Fence':
        return <Fence className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      case 'Trash2':
        return <Trash2 className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      case 'Construction':
        return <Construction className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
      default:
        return <Hammer className="w-6 h-6 text-[#5A5A40] stroke-[1.15]" />;
    }
  };

  const toggleExpand = (id: string) => {
    if (expandedServiceId === id) {
      setExpandedServiceId(null);
    } else {
      setExpandedServiceId(id);
    }
  };

  return (
    <section id="services" className="py-24 bg-[#F5F2ED] border-y border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-[#1A1A1A]/30"></span>
            <span className="font-sans-display text-[10px] uppercase tracking-[0.25em] text-[#5A5A40] font-bold">
              {language === 'en' ? 'Areas of Expertise' : 'Направления Экспертизы'}
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight text-[#1A1A1A] mb-8 leading-[1.1] italic">
            {language === 'en' ? (
              <>We elevate & stabilize <br className="hidden md:block"/>structural foundations</>
            ) : (
              <>Мы поднимаем дома и <br className="hidden md:block"/>ремонтируем любые фундаменты</>
            )}
          </h2>
          <p className="font-sans text-[#1A1A1A]/70 text-sm md:text-base leading-relaxed font-light max-w-2xl">
            {language === 'en' ? (
              'Our engineering approach combines precision site-work, computerized hydraulic house lifting, and complete moisture encapsulation to protect and preserve properties across Washington State.'
            ) : (
              'Наш инженерный подход сочетает высокоточную планировку, компьютерный гидравлический подъем домов и капитальное капсулирование подполий для защиты и сохранения недвижимости в штате Вашингтон.'
            )}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="services-grid">
          {services.map((service: Service) => {
            const isExpanded = expandedServiceId === service.id;
            return (
              <div
                key={service.id}
                id={`service-${service.id}`}
                className={`bg-white/40 border border-[#1A1A1A]/10 p-8 md:p-10 rounded-none transition-all duration-500 flex flex-col justify-between relative overflow-hidden ${
                  isExpanded ? 'bg-white/95 ring-1 ring-[#1A1A1A]/25 lg:col-span-3 lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start' : 'hover:bg-white hover:border-[#1A1A1A]/20 hover:shadow-xs'
                }`}
              >
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 w-1 h-full bg-[#5A5A40] opacity-0 hover:opacity-100 transition-opacity" />

                {/* Service Left Column (Header & Icon) */}
                <div className={`${isExpanded ? 'lg:col-span-5' : 'w-full'}`}>
                  <div className="w-12 h-12 bg-[#1A1A1A]/5 flex items-center justify-center rounded-none mb-6 border border-[#1A1A1A]/5">
                    {getIcon(service.iconName)}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[#1A1A1A] mb-4">
                    {service.title}
                  </h3>
                  <p className="font-sans text-[#1A1A1A]/75 text-xs md:text-sm leading-relaxed mb-8 font-light">
                    {service.description}
                  </p>
                  
                  <button
                    onClick={() => toggleExpand(service.id)}
                    className="flex items-center gap-2 text-[10px] font-sans-display font-bold uppercase tracking-[0.15em] text-[#1A1A1A] hover:text-[#5A5A40] transition-colors focus:outline-none"
                    id={`btn-expand-${service.id}`}
                  >
                    {isExpanded ? (
                      <>
                        {language === 'en' ? 'Collapse details' : 'Свернуть описание'} <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        {language === 'en' ? 'Learn more' : 'Подробнее об услуге'} <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <div className="mt-8 pt-8 border-t border-[#1A1A1A]/10 lg:mt-0 lg:pt-0 lg:border-t-0 lg:col-span-7 animate-fade-in">
                    <h4 className="font-sans-display text-[10px] uppercase tracking-[0.2em] text-[#5A5A40] font-bold mb-4">
                      {language === 'en' ? 'Our Approach & Methodology' : 'О подходе и методологии'}
                    </h4>
                    <p className="font-display text-lg md:text-xl text-[#1A1A1A]/90 leading-relaxed mb-6 italic font-light">
                      {service.fullDescription}
                    </p>
                    <div className="h-[1px] bg-[#1A1A1A]/10 my-5" />
                    <h4 className="font-sans-display text-[10px] uppercase tracking-[0.2em] text-[#5A5A40] font-bold mb-4">
                      {language === 'en' ? 'What is included in this service:' : 'Что включено в услугу:'}
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[#1A1A1A]/80 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-[#5A5A40] shrink-0 mt-0.5 stroke-[2]" />
                          <span className="font-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
