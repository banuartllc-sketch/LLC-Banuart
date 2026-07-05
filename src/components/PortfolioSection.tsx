import React, { useState, useEffect } from 'react';
import { PORTFOLIO_EN, PORTFOLIO_RU } from '../data';
import { PortfolioProject } from '../types';
import { X, ArrowRight, Eye, Calendar, MapPin, Tag } from 'lucide-react';

interface PortfolioSectionProps {
  language: 'en' | 'ru';
}

export default function PortfolioSection({ language }: PortfolioSectionProps) {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const portfolio = language === 'en' ? PORTFOLIO_EN : PORTFOLIO_RU;

  const categories = language === 'en' 
    ? ['All', 'House Lifting & Leveling', 'Foundation Repair', 'Drainage & Waterproofing', 'Crawlspace Encapsulation']
    : ['Все', 'Подъем домов', 'Ремонт фундамента', 'Дренажные системы', 'Ремонт и очистка подполий'];

  // Reset active category index if language changes and the index goes out of bounds (unlikely, but safe)
  useEffect(() => {
    if (activeCategoryIndex >= categories.length) {
      setActiveCategoryIndex(0);
    }
  }, [language, categories.length, activeCategoryIndex]);

  const filteredProjects = activeCategoryIndex === 0
    ? portfolio
    : portfolio.filter(project => project.category === categories[activeCategoryIndex]);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#1A1A1A]/30"></span>
              <span className="font-sans-display text-[10px] uppercase tracking-[0.25em] text-[#5A5A40] font-bold">
                {language === 'en' ? 'Featured Projects' : 'Архив Работ'}
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight text-[#1A1A1A] mb-4 italic">
              {language === 'en' ? 'Case Studies' : 'Портфолио проектов'}
            </h2>
            <p className="font-sans text-[#1A1A1A]/70 text-xs md:text-sm leading-relaxed font-light">
              {language === 'en' ? (
                'Explore selected projects demonstrating our structural engineering expertise, unified hydraulic elevation safety, and high-quality results across the Pacific Northwest.'
              ) : (
                'Ознакомьтесь с избранными проектами, демонстрирующими наш инженерный опыт, безопасность гидравлического подъема и высокие стандарты качества на северо-западе США.'
              )}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 lg:mb-2" id="portfolio-filters">
            {categories.map((cat, index) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryIndex(index)}
                className={`px-4 py-2.5 text-[10px] font-sans-display font-bold tracking-wider uppercase transition-all duration-300 rounded-none focus:outline-none border ${
                  activeCategoryIndex === index
                    ? 'bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A]'
                    : 'bg-[#F5F2ED]/45 border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A]'
                }`}
                id={`filter-${index}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10" id="portfolio-grid">
          {filteredProjects.map((project: PortfolioProject) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer flex flex-col justify-between overflow-hidden border border-[#1A1A1A]/10 bg-[#F5F2ED]/25 hover:bg-white hover:border-[#1A1A1A]/25 transition-all duration-500 rounded-none"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1A1A]/5 rounded-none">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-102"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#1A1A1A]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-12 h-12 bg-[#F5F2ED] flex items-center justify-center rounded-none shadow-xs border border-[#1A1A1A]/15 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                    <Eye className="w-5 h-5 text-[#1A1A1A]" />
                  </div>
                </div>
                {/* Year Badge */}
                <span className="absolute bottom-4 left-4 bg-[#F5F2ED]/95 border border-[#1A1A1A]/10 px-2.5 py-1 text-[9px] font-sans-display tracking-widest uppercase text-[#1A1A1A] rounded-none font-bold">
                  {project.year}
                </span>
              </div>

              {/* Text info */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] font-extrabold block mb-2">
                    {project.category}
                  </span>
                  <h3 className="font-display text-2xl font-normal tracking-tight text-[#1A1A1A] mb-3 group-hover:text-[#5A5A40] transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans text-[#1A1A1A]/75 text-xs md:text-sm leading-relaxed font-light mb-6">
                    {project.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-sans-display font-bold uppercase tracking-[0.15em] text-[#1A1A1A] group-hover:text-[#5A5A40] group-hover:translate-x-1 transition-all duration-300">
                  {language === 'en' ? 'View Case Study' : 'Посмотреть кейс'} <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-24 border border-dashed border-[#1A1A1A]/20 rounded-none bg-[#F5F2ED]/20">
            <p className="text-[#1A1A1A]/60 font-light text-sm">
              {language === 'en' ? 'There are no published projects in this category yet.' : 'В данной категории пока нет опубликованных проектов.'}
            </p>
          </div>
        )}

        {/* Case Study Modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/75 backdrop-blur-xs animate-fade-in"
            id="portfolio-modal"
          >
            {/* Modal Body */}
            <div
              className="bg-[#F5F2ED] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-none shadow-2xl border border-[#1A1A1A]/20 relative"
              id="portfolio-modal-content"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#F5F2ED] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] text-[#1A1A1A] flex items-center justify-center rounded-none shadow-xs focus:outline-none transition-colors border border-[#1A1A1A]/20"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Banner */}
              <div className="relative aspect-[16/9] w-full bg-[#1A1A1A]/5">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-12 md:right-12 text-white">
                  <span className="text-[10px] font-sans-display tracking-[0.2em] uppercase text-[#F5F2ED]/90 bg-white/10 backdrop-blur-xs px-2.5 py-1 border border-white/10 rounded-none font-bold">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-display text-3xl md:text-5xl font-light tracking-tight mt-4 leading-none italic">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Details Grid */}
              <div className="p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#F5F2ED]">
                {/* Description Column */}
                <div className="lg:col-span-7">
                  <h4 className="font-sans-display text-[10px] uppercase tracking-[0.2em] text-[#5A5A40] font-bold mb-4">
                    {language === 'en' ? 'Project Overview' : 'Описание проекта'}
                  </h4>
                  <p className="font-display text-lg text-[#1A1A1A] leading-relaxed mb-6 font-light italic">
                    {selectedProject.description}
                  </p>

                  <h4 className="font-sans-display text-[10px] uppercase tracking-[0.2em] text-[#5A5A40] font-bold mb-4 mt-8">
                    {language === 'en' ? 'Solutions Implemented' : 'Реализованные решения'}
                  </h4>
                  <ul className="space-y-3">
                    {selectedProject.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs text-[#1A1A1A]/85 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-none bg-[#5A5A40] shrink-0 mt-2" />
                        <span className="font-light">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sidebar Info Column */}
                <div className="lg:col-span-5 bg-white/50 p-6 md:p-8 rounded-none h-fit border border-[#1A1A1A]/10">
                  <h4 className="font-sans-display text-[10px] uppercase tracking-[0.15em] text-[#5A5A40] font-bold mb-6">
                    {language === 'en' ? 'Project Parameters' : 'Параметры проекта'}
                  </h4>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#F5F2ED] flex items-center justify-center border border-[#1A1A1A]/10 rounded-none">
                        <Calendar className="w-4 h-4 text-[#5A5A40]" />
                      </div>
                      <div>
                        <span className="text-[9px] font-sans-display uppercase tracking-[0.15em] text-[#1A1A1A]/55 font-bold block">
                          {language === 'en' ? 'Completion Year' : 'Год реализации'}
                        </span>
                        <span className="text-xs text-[#1A1A1A] font-semibold">{selectedProject.year}</span>
                      </div>
                    </div>

                    {selectedProject.location && (
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#F5F2ED] flex items-center justify-center border border-[#1A1A1A]/10 rounded-none">
                          <MapPin className="w-4 h-4 text-[#5A5A40]" />
                        </div>
                        <div>
                          <span className="text-[9px] font-sans-display uppercase tracking-[0.15em] text-[#1A1A1A]/55 font-bold block">
                            {language === 'en' ? 'Location' : 'Локация'}
                          </span>
                          <span className="text-xs text-[#1A1A1A] font-semibold">{selectedProject.location}</span>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#F5F2ED] flex items-center justify-center border border-[#1A1A1A]/10 rounded-none">
                        <Tag className="w-4 h-4 text-[#5A5A40]" />
                      </div>
                      <div>
                        <span className="text-[9px] font-sans-display uppercase tracking-[0.15em] text-[#1A1A1A]/55 font-bold block">
                          {language === 'en' ? 'Service Line' : 'Индустрия'}
                        </span>
                        <span className="text-xs text-[#1A1A1A] font-semibold">{selectedProject.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="h-[1px] bg-[#1A1A1A]/10 my-6" />

                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      // Scroll to contact form
                      const contactSection = document.getElementById('contact');
                      if (contactSection) {
                        contactSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#5A5A40] text-[#F5F2ED] text-[10px] font-sans-display font-bold tracking-[0.2em] uppercase rounded-none transition-colors text-center"
                  >
                    {language === 'en' ? 'Discuss a Similar Project' : 'Обсудить аналогичный проект'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
