import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertTriangle,
  Flame,
  Wrench,
  Layers,
  Activity,
  CheckCircle,
  HelpCircle,
  ArrowRight,
  Shield,
  Compass,
  Zap,
  Hammer
} from 'lucide-react';

interface SpecsSectionProps {
  language: 'en' | 'ru';
}

type TabType = 'warning_signs' | 'causes' | 'solutions' | 'process';

export default function SpecsSection({ language }: SpecsSectionProps) {
  const [activeTab, setActiveTab] = useState<TabType>('warning_signs');

  const tabs = [
    {
      id: 'warning_signs' as TabType,
      label_en: 'Warning Signs',
      label_ru: 'Признаки аварийности',
      icon: AlertTriangle
    },
    {
      id: 'causes' as TabType,
      label_en: 'Causes of Damage',
      label_ru: 'Причины деформации',
      icon: Activity
    },
    {
      id: 'solutions' as TabType,
      label_en: 'Technical Specifications',
      label_ru: 'Технические решения',
      icon: Wrench
    },
    {
      id: 'process' as TabType,
      label_en: 'The Repair Process',
      label_ru: 'Технология работ',
      icon: Layers
    }
  ];

  const warningSigns = [
    {
      title_en: 'Drywall & Brickwork Cracks',
      title_ru: 'Трещины на фасаде и гипсокартоне',
      desc_en: 'Diagonal cracks starting from corners of doors and windows, or stair-step cracks in exterior brick mortar lines exceeding 1/8".',
      desc_ru: 'Диагональные трещины в углах проемов окон и дверей, а также ступенчатые трещины по кладочным швам кирпича толщиной более 3 мм.',
      severity: 'High / Критическая'
    },
    {
      title_en: 'Sticking Doors & Windows',
      title_ru: 'Заклинивание дверей и окон',
      desc_en: 'Doors and windows that drag on their frames, refuse to latch correctly, or become completely jammed due to uneven structural shifting.',
      desc_ru: 'Двери и окна, которые трутся о коробки, перестают плотно закрываться или блокируются из-за перекоса силовой рамы здания.',
      severity: 'Medium / Средняя'
    },
    {
      title_en: 'Sloping or Sagging Floors',
      title_ru: 'Провисание и уклон полов',
      desc_en: 'Uneven, sloping floors that flex or bounce. Sloppy gradients exceeding 1 inch of slope per 10 feet indicate support column failure.',
      desc_ru: 'Неровные, наклонные полы, которые прогибаются или «пружинят». Уклон более 2.5 см на каждые 3 метра указывает на деформацию балок.',
      severity: 'High / Критическая'
    },
    {
      title_en: 'Bowing Basement/Crawlspace Walls',
      title_ru: 'Искривление цокольных стен',
      desc_en: 'Foundation stem walls or basement walls bowing inward. Caused by saturated soils exerting lateral hydrostatic pressure.',
      desc_ru: 'Выгибание бетонных или блочных стен подвала вовнутрь. Вызывается избыточным боковым давлением влажного пучинистого грунта.',
      severity: 'Critical / Аварийная'
    },
    {
      title_en: 'Fascia Board & Trim Gaps',
      title_ru: 'Зазоры в отделке и кровле',
      desc_en: 'Exterior trim, siding boards, or fascia details pulling away from the main structure, exposing framing to weather and rot.',
      desc_ru: 'Отхождение внешних декоративных элементов, сайдинга или подкровельных досок от стен здания, что открывает доступ влаге.',
      severity: 'Low / Начальная'
    },
    {
      title_en: 'Standing Water & Musty Crawlspace',
      title_ru: 'Сырость и вода в подполе',
      desc_en: 'Excessive relative humidity, standing puddles, musty odors, and mold on support joists. Encourages wood-destroying organisms.',
      desc_ru: 'Повышенная влажность, лужи на грунте, затхлый запах и появление плесени на балках пола. Способствует гниению древесины.',
      severity: 'Medium / Средняя'
    }
  ];

  const causes = [
    {
      title_en: 'Expansive Clay Soils (Silt/Clay)',
      title_ru: 'Пучинистые и глинистые грунты',
      desc_en: 'Western Washington soils absorb massive winter water and swell, then dry and shrink in summer, causing constant cycling under footings.',
      desc_ru: 'Грунты Западного Вашингтона впитывают огромные объемы осадков зимой, расширяясь, и усыхают летом, вызывая постоянные колебания фундамента.',
      impact_en: 'Continuous soil movement leads to differential settlement.',
      impact_ru: 'Неравномерные деформации основания приводят к просадкам стен.'
    },
    {
      title_en: 'Inadequate Perimeter Drainage',
      title_ru: 'Слабый или отсутствующий дренаж',
      desc_en: 'Saturated soils near the foundation exert hydrostatic pressure, leading to wall bowing, concrete spalling, and basement flooding.',
      desc_ru: 'Переувлажненный грунт у стен оказывает колоссальное боковое давление, что гнет стены, разрушает бетон и затапливает подвал.',
      impact_en: 'Hydrostatic forces degrade masonry and force water through cracks.',
      impact_ru: 'Гидростатическое давление деформирует бетон и продавливает воду сквозь микротрещины.'
    },
    {
      title_en: 'Erosion and Runoff Washouts',
      title_ru: 'Вымывание и эрозия грунтов',
      desc_en: 'Defective gutters and misdirected downspout runoff wash away vital load-bearing aggregate right from under the concrete footing corners.',
      desc_ru: 'Неисправные водостоки и слив дождевой воды прямо под фундамент вымывают опорный песок и щебень из-под углов здания.',
      impact_en: 'Loss of soil support creates structural voids and sudden sinking.',
      impact_ru: 'Вымывание грунта образует опасные пустоты, вызывая резкую усадку углов.'
    },
    {
      title_en: 'Poor Soil Compaction During Build',
      title_ru: 'Плохое уплотнение засыпки при стройке',
      desc_en: 'When developer fill dirt isn\'t compacted with industrial vibration rollers, the heavy structure weight naturally sinks it over time.',
      desc_ru: 'Если привозной грунт не был уплотнен виброплитами при строительстве, вес здания начинает уплотнять его естественным путем, оседая.',
      impact_en: 'Slow, progressive foundation sinking over the first 10-20 years.',
      impact_ru: 'Медленная, прогрессирующая просадка дома в течение первых 10-20 лет.'
    },
    {
      title_en: 'Pacific Northwest Seismic Activity',
      title_ru: 'Сейсмическая уязвимость региона',
      desc_en: 'Minor structural tremors shake loose soil columns. Unbolted homes can slip entirely off their concrete stem wall foundations.',
      desc_ru: 'Периодические подземные толчки встряхивают слои грунта. Здания, не закрепленные анкерами, могут съехать с цокольного основания.',
      impact_en: 'Catastrophic shifting during seismic waves without retrofit bolting.',
      impact_ru: 'Риск катастрофического сдвига дома без проведения сейсмоусиления.'
    }
  ];

  const solutions = [
    {
      title_en: 'Helical Pier Foundation Underpinning',
      title_ru: 'Винтовые сваи для усиления основания',
      brand: 'PierTech® / ECP® Structural USA',
      specs_en: 'Manufactured from high-strength 2-7/8" or 3-1/2" OD structural carbon steel. Helical plates are screwed deep into load-bearing dense strata.',
      specs_ru: 'Изготавливаются из высокопрочной стали диаметром 73 мм или 89 мм. Винтовые лопасти вкручиваются глубоко в несущий материковый грунт.',
      metrics_en: '45,000 lbs (22.5 Tons) working capacity per pier under warranty.',
      metrics_ru: 'Несущая способность до 20 тонн на одну сваю с долгосрочной гарантией.'
    },
    {
      title_en: 'Hydraulic Push Pier Systems',
      title_ru: 'Трубчатые забивные стальные сваи',
      brand: 'Stabil-Loc® / Concentric Push Piers',
      specs_en: 'Concentric high-grade galvanized steel pier tubes driven directly into stable bedrock, utilizing the building\'s weight as hydraulic resistance.',
      specs_ru: 'Толстостенные оцинкованные стальные трубы, вдавливаемые гидравликой до упора в твердую скальную породу с опорой на вес самого здания.',
      metrics_en: 'Engineered with a certified 2:1 structural safety factor.',
      metrics_ru: 'Инженерный запас прочности по стандарту безопасности 2:1.'
    },
    {
      title_en: 'Expanding Geo-Polyurethane Slabjacking',
      title_ru: 'Подъем плит геополимером (Slabjacking)',
      brand: 'NCFI® Polyurethanes / HydroForm®',
      specs_en: 'Surgical injection of high-density expanding polyurethane foam through small 5/8" ports to fill sub-slab voids and lift concrete slabs.',
      specs_ru: 'Ювелирные инъекции двухкомпонентного расширяющегося пенополиуретана через отверстия 16 мм для заделки пустот и подъема бетонных плит.',
      metrics_en: 'Certified to NSF/ANSI Standard 61; water-resistant and eco-friendly.',
      metrics_ru: 'Экологический сертификат NSF/ANSI 61, полная влагостойкость.'
    },
    {
      title_en: 'Carbon Fiber Reinforcement Straps',
      title_ru: 'Углеволоконное армирование стен подвала',
      brand: 'Simpson Strong-Tie® / Fortress Grid',
      specs_en: 'Heavy aerospace carbon fiber fabric laminated with high-yield epoxy resin directly onto bowing crawlspace or basement walls.',
      specs_ru: 'Сверхпрочные ленты из авиационного углеволокна, наклеиваемые на эпоксидный клей для стабилизации выгибающихся бетонных стен.',
      metrics_en: '10 times the tensile strength of steel; completely flat profile.',
      metrics_ru: 'Прочность на растяжение в 10 раз выше стали; плоский незаметный профиль.'
    },
    {
      title_en: 'Heavy-Duty Adjustable Steel Support Columns',
      title_ru: 'Винтовые регулируемые опоры (SmartJacks)',
      brand: 'BanuArt Structural Custom / SmartJack®',
      specs_en: 'Hot-dip galvanized, adjustable structural column posts installed on engineered precast concrete footing pads to lift sagging wood beams.',
      specs_ru: 'Горячеоцинкованные стальные трубчатые опоры с регулировочной резьбой, монтируемые на бетонные подушки для выравнивания балок пола.',
      metrics_en: 'Supports wood girder beams with up to 60,000 lbs load capacity.',
      metrics_ru: 'Предельная несущая нагрузка на узел до 27 тонн для тяжелых прогонов.'
    },
    {
      title_en: 'Seismic Structural Retrofitting',
      title_ru: 'Сейсмическая анкеровка и усиление',
      brand: 'Simpson Strong-Tie® URFP / HDU System',
      specs_en: 'Sill plate retrofitting with universal foundation plates, epoxy-anchored steel bolts, and cripple wall plywood structural shear bracing.',
      specs_ru: 'Закрепление нижней обвязки дома анкерными болтами на эпоксидной смоле, монтаж скоб URFP и обшивка каркасных стен фанерой.',
      metrics_en: 'Meets full Seattle & King County seismic reinforcement codes.',
      metrics_ru: 'Полное соответствие антисейсмическим кодам округа Кинг (Сиэтл).'
    }
  ];

  const processes = [
    {
      step: '01',
      title_en: 'Geotechnical & Structural Audit',
      title_ru: 'Диагностика и проектирование',
      desc_en: 'Using digital laser levels, moisture sensors, and foundation mapping to locate the exact settlement pattern and plan stable pier placement.',
      desc_ru: 'При помощи лазерных ротационных нивелиров, влагомеров и картирования фундамента определяем точки просадки и рассчитываем шаг свай.'
    },
    {
      step: '02',
      title_en: 'Surgical Hand Excavation',
      title_ru: 'Бережная локальная выемка грунта',
      desc_en: 'Digging small 3x3 ft access holes down to the foundation footing at engineered intervals, ensuring zero damage to surrounding landscaping.',
      desc_ru: 'Разработка небольших приямков 90х90 см до подошвы фундамента на расчетных интервалах. Гарантирует сохранность вашего газона и посадок.'
    },
    {
      step: '03',
      title_en: 'Footing Prep & Bracket Install',
      title_ru: 'Подготовка подошвы и монтаж опор',
      desc_en: 'The concrete footing is chipped flat at placement points. Heavy industrial steel anchor brackets are bolted directly to the footing.',
      desc_ru: 'Бетонная подошва зачищается и выравнивается. Силовые кронштейны из литой стали монтируются анкерами прямо к телу фундамента.'
    },
    {
      step: '04',
      title_en: 'Hydraulic Pier Driving & Loading',
      title_ru: 'Вдавливание свай до плотных грунтов',
      desc_en: 'Piers are driven hydraulically or screwed deep into the earth. We monitor pressure gauges to guarantee we reach stable bedrock or load-bearing clay.',
      desc_ru: 'Стальные сваи забиваются или вкручиваются в землю. Контролируем манометры, гарантируя достижение плотного несущего пласта.'
    },
    {
      step: '05',
      title_en: 'Synchronized Hydraulic Lifting',
      title_ru: 'Синхронный подъем и выравнивание',
      desc_en: 'Multiple high-capacity hydraulic jacks are linked to a unified pump station. The building structure is lifted in 1/16" increments to level.',
      desc_ru: 'Домкраты высокого давления подключаются к единой гидростанции. Подъем здания происходит синхронно по 1.5 мм до идеального горизонта.'
    },
    {
      step: '06',
      title_en: 'Solid Lock & Backfill Remediation',
      title_ru: 'Фиксация свай, засыпка и уборка',
      desc_en: 'Piers are securely locked with heavy mechanical bolts. Excavated areas are backfilled, compacted in layers, and fully cleaned.',
      desc_ru: 'Кронштейны намертво фиксируются на сваях стальными замками. Приямки засыпаются с послойной трамбовкой, участок полностью очищается.'
    }
  ];

  return (
    <section id="specs" className="py-24 bg-white border-b border-[#1A1A1A]/10 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-[#5A5A40]"></span>
            <span className="font-sans-display text-[10px] uppercase tracking-[0.25em] text-[#5A5A40] font-bold">
              {language === 'en' ? 'Engineering Specifications' : 'Технические Спецификации'}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight text-[#1A1A1A] mb-6 leading-tight">
            {language === 'en' ? (
              <>Professional-Grade Repair <br className="hidden md:block" /><span className="italic font-light text-[#5A5A40]">Specifications & Standards</span></>
            ) : (
              <>Стандарты и спецификации <br className="hidden md:block" /><span className="italic font-light text-[#5A5A40]">профессионального ремонта</span></>
            )}
          </h2>
          <p className="font-sans text-[#1A1A1A]/70 text-sm md:text-base leading-relaxed font-light">
            {language === 'en' ? (
              'We implement code-compliant structural solutions utilizing the highest standards in the foundation industry. Explore our diagnostic guides, causes, technologies, and step-by-step repair methodology.'
            ) : (
              'Мы внедряем передовые инженерные решения, строго соблюдая строительные нормативы. Ознакомьтесь со справочником признаков деградации, причин деформаций, применяемых нами брендов и этапов проведения работ.'
            )}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#1A1A1A]/10 pb-4 mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-5 py-3.5 text-xs font-sans-display font-semibold uppercase tracking-wider transition-all duration-300 rounded-none border ${
                  isActive
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-[#F5F2ED]/40 text-[#1A1A1A]/70 border-[#1A1A1A]/10 hover:bg-[#F5F2ED] hover:text-[#1A1A1A]'
                }`}
                id={`tab-btn-${tab.id}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#F5F2ED]' : 'text-[#5A5A40]'}`} />
                {language === 'en' ? tab.label_en : tab.label_ru}
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels with Motion */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'warning_signs' && (
              <motion.div
                key="warning_signs"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {warningSigns.map((sign, idx) => (
                  <div
                    key={idx}
                    className="border border-[#1A1A1A]/15 bg-[#F5F2ED]/25 p-8 flex flex-col justify-between hover:bg-[#F5F2ED]/50 transition-all duration-300 hover:border-[#5A5A40]/30"
                  >
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-red-50 border border-red-200/50 text-[9px] font-sans-display font-semibold text-red-700 uppercase tracking-wider mb-6">
                        <AlertTriangle className="w-3 h-3 text-red-600 shrink-0" />
                        {language === 'en' ? 'Severity' : 'Опасность'}: {sign.severity}
                      </div>
                      <h3 className="font-display text-xl font-medium text-[#1A1A1A] mb-3 leading-tight">
                        {language === 'en' ? sign.title_en : sign.title_ru}
                      </h3>
                      <p className="font-sans text-xs text-[#1A1A1A]/75 leading-relaxed font-light">
                        {language === 'en' ? sign.desc_en : sign.desc_ru}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'causes' && (
              <motion.div
                key="causes"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                {causes.map((cause, idx) => (
                  <div
                    key={idx}
                    className="border border-[#1A1A1A]/10 p-8 bg-[#F5F2ED]/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-[#F5F2ED]/35 transition-all duration-300"
                  >
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#5A5A40] font-bold">C0{idx + 1}</span>
                        <h3 className="font-display text-lg font-medium text-[#1A1A1A]">
                          {language === 'en' ? cause.title_en : cause.title_ru}
                        </h3>
                      </div>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="font-sans text-xs text-[#1A1A1A]/75 leading-relaxed font-light">
                        {language === 'en' ? cause.desc_en : cause.desc_ru}
                      </p>
                    </div>
                    <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-[#1A1A1A]/10 pt-4 lg:pt-0 lg:pl-6">
                      <h4 className="font-sans-display text-[9px] uppercase tracking-widest text-[#5A5A40] font-bold mb-1">
                        {language === 'en' ? 'Structural Impact' : 'Влияние на дом'}
                      </h4>
                      <p className="font-sans text-[11px] text-[#1A1A1A]/90 font-light leading-relaxed italic">
                        {language === 'en' ? cause.impact_en : cause.impact_ru}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'solutions' && (
              <motion.div
                key="solutions"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                {solutions.map((sol, idx) => (
                  <div
                    key={idx}
                    className="border border-[#1A1A1A]/15 bg-white p-8 md:p-10 flex flex-col justify-between hover:shadow-xs transition-all duration-300 hover:border-[#5A5A40]/40"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-6">
                        <span className="font-mono text-xs text-[#5A5A40] font-bold">TECH-{idx + 1}</span>
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#5A5A40]/10 border border-[#5A5A40]/25 text-[8px] font-mono text-[#5A5A40] font-bold uppercase tracking-wider">
                          {sol.brand}
                        </div>
                      </div>
                      <h3 className="font-display text-xl font-medium text-[#1A1A1A] mb-4">
                        {language === 'en' ? sol.title_en : sol.title_ru}
                      </h3>
                      <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed font-light mb-6">
                        {language === 'en' ? sol.specs_en : sol.specs_ru}
                      </p>
                    </div>
                    <div className="pt-5 border-t border-[#1A1A1A]/10 flex items-center gap-3">
                      <Shield className="w-4 h-4 text-[#5A5A40] shrink-0" />
                      <div>
                        <h4 className="font-sans-display text-[9px] uppercase tracking-widest text-[#5A5A40] font-bold">
                          {language === 'en' ? 'Engineering Capacity' : 'Несущие характеристики'}
                        </h4>
                        <p className="font-sans text-[11px] text-[#1A1A1A]/90 font-medium">
                          {language === 'en' ? sol.metrics_en : sol.metrics_ru}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'process' && (
              <motion.div
                key="process"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {processes.map((p, idx) => (
                  <div
                    key={idx}
                    className="border border-[#1A1A1A]/10 bg-[#F5F2ED]/10 p-8 flex flex-col justify-between relative hover:bg-white hover:border-[#5A5A40]/30 hover:shadow-xs transition-all duration-300"
                  >
                    <div>
                      <div className="text-4xl font-display font-light text-[#5A5A40]/20 mb-6 font-mono">
                        {p.step}
                      </div>
                      <h3 className="font-display text-lg font-medium text-[#1A1A1A] mb-3 leading-tight">
                        {language === 'en' ? p.title_en : p.title_ru}
                      </h3>
                      <p className="font-sans text-xs text-[#1A1A1A]/75 leading-relaxed font-light">
                        {language === 'en' ? p.desc_en : p.desc_ru}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CTA Footer */}
        <div className="mt-16 pt-12 border-t border-[#1A1A1A]/10 flex flex-col sm:flex-row gap-6 items-center justify-between">
          <div className="text-center sm:text-left">
            <h4 className="font-display text-lg font-medium text-[#1A1A1A] mb-1">
              {language === 'en' ? 'Need an engineered structural evaluation?' : 'Требуется профессиональная экспертиза фундамента?'}
            </h4>
            <p className="font-sans text-xs text-[#1A1A1A]/70 font-light">
              {language === 'en' 
                ? 'We provide fully licensed home inspections and tailored technical reports.' 
                : 'Предоставляем официальные экспертные заключения и детализированный расчет стоимости.'}
            </p>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3.5 bg-[#5A5A40] hover:bg-[#1A1A1A] text-white text-[10px] font-sans-display font-bold uppercase tracking-wider rounded-none transition-colors flex items-center gap-2"
          >
            {language === 'en' ? 'Schedule Free Inspection' : 'Заказать бесплатную экспертизу'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
