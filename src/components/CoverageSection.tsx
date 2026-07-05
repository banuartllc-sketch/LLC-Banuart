import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Search, Check, Shield, Navigation, Compass, Phone, ArrowRight, AlertCircle, Info, Hammer, CheckCircle, Clock } from 'lucide-react';

interface CoverageSectionProps {
  language: 'en' | 'ru';
}

interface CountyInfo {
  id: string;
  name_en: string;
  name_ru: string;
  path: string;
  labelX: number;
  labelY: number;
  cities_en: string[];
  cities_ru: string[];
  status_en: string;
  status_ru: string;
  teams: number;
}

export default function CoverageSection({ language }: CoverageSectionProps) {
  const [selectedCountyId, setSelectedCountyId] = useState<string>('king');
  const [hoveredCountyId, setHoveredCountyId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<{ found: boolean; message: string } | null>(null);

  // 12 Western Washington Counties colored green in the reference image
  const counties: CountyInfo[] = [
    {
      id: 'whatcom',
      name_en: 'Whatcom',
      name_ru: 'Whatcom',
      path: 'M 380,50 L 680,50 L 680,130 L 390,130 Q 375,100 380,50 Z',
      labelX: 530,
      labelY: 95,
      cities_en: ['Bellingham', 'Lynden', 'Ferndale', 'Blaine'],
      cities_ru: ['Беллингхем', 'Линден', 'Ферндейл', 'Блейн'],
      status_en: 'Active Coverage Zone — Scheduled Dispatch Available',
      status_ru: 'Зона обслуживания — Доступны плановые выезды',
      teams: 1
    },
    {
      id: 'skagit',
      name_en: 'Skagit',
      name_ru: 'Skagit',
      path: 'M 390,130 L 680,130 L 680,210 L 395,210 Q 380,170 390,130 Z',
      labelX: 530,
      labelY: 175,
      cities_en: ['Mount Vernon', 'Anacortes', 'Sedro-Woolley', 'Burlington'],
      cities_ru: ['Маунт-Вернон', 'Анакортес', 'Седро-Вулли', 'Берлингтон'],
      status_en: 'Active Coverage Zone — Scheduled Dispatch Available',
      status_ru: 'Зона обслуживания — Доступны плановые выезды',
      teams: 1
    },
    {
      id: 'snohomish',
      name_en: 'Snohomish',
      name_ru: 'Snohomish',
      path: 'M 395,210 L 680,210 L 680,295 L 400,295 Q 385,250 395,210 Z',
      labelX: 530,
      labelY: 255,
      cities_en: ['Everett', 'Lynnwood', 'Marysville', 'Edmonds', 'Snohomish'],
      cities_ru: ['Эверетт', 'Линвуд', 'Мэрисвилл', 'Эдмондс', 'Снохомиш'],
      status_en: 'Premium Coverage Zone — Same-Day Engineering Dispatch',
      status_ru: 'Премиум-зона — Выезд инженера в тот же день',
      teams: 2
    },
    {
      id: 'king',
      name_en: 'King',
      name_ru: 'King',
      path: 'M 400,295 L 680,295 L 680,405 L 415,405 Q 400,350 400,295 Z',
      labelX: 530,
      labelY: 355,
      cities_en: ['Seattle', 'Bellevue', 'Kirkland', 'Redmond', 'Renton', 'Kent', 'Sammamish'],
      cities_ru: ['Сиэтл', 'Белвью', 'Киркленд', 'Редмонд', 'Рентон', 'Кент', 'Саммамиш'],
      status_en: 'Core Premium Zone — 30-Min SLA Response (HQ Zone)',
      status_ru: 'Основная зона — Реакция за 30 минут (Зона HQ)',
      teams: 3
    },
    {
      id: 'pierce',
      name_en: 'Pierce',
      name_ru: 'Pierce',
      path: 'M 415,405 L 680,405 L 680,490 L 375,490 Q 395,445 415,405 Z',
      labelX: 530,
      labelY: 455,
      cities_en: ['Tacoma', 'Puyallup', 'Lakewood', 'Gig Harbor', 'Bonney Lake'],
      cities_ru: ['Такома', 'Пуяллап', 'Лейквуд', 'Гиг-Харбор', 'Бонни-Лейк'],
      status_en: 'Premium Coverage Zone — Same-Day Engineering Dispatch',
      status_ru: 'Премиум-зона — Выезд инженера в тот же день',
      teams: 2
    },
    {
      id: 'lewis',
      name_en: 'Lewis',
      name_ru: 'Lewis',
      path: 'M 260,490 L 680,490 L 680,575 L 260,575 Z',
      labelX: 470,
      labelY: 535,
      cities_en: ['Centralia', 'Chehalis', 'Morton', 'Winlock'],
      cities_ru: ['Сентрейлия', 'Чехейлис', 'Мортон', 'Винлок'],
      status_en: 'Active Coverage Zone — Scheduled Dispatch Available',
      status_ru: 'Зона обслуживания — Доступны плановые выезды',
      teams: 1
    },
    {
      id: 'thurston',
      name_en: 'Thurston',
      name_ru: 'Thurston',
      path: 'M 260,420 L 375,420 L 375,490 L 260,490 Z',
      labelX: 320,
      labelY: 460,
      cities_en: ['Olympia', 'Lacey', 'Tumwater', 'Yelm'],
      cities_ru: ['Олимпия', 'Лейси', 'Тамвотер', 'Йельм'],
      status_en: 'Premium Coverage Zone — Same-Day Engineering Dispatch',
      status_ru: 'Премиум-зона — Выезд инженера в тот же день',
      teams: 1
    },
    {
      id: 'mason',
      name_en: 'Mason',
      name_ru: 'Mason',
      path: 'M 215,350 L 315,350 L 315,420 L 215,420 Z',
      labelX: 265,
      labelY: 390,
      cities_en: ['Shelton', 'Belfair', 'Allyn'],
      cities_ru: ['Шелтон', 'Белфэйр', 'Эллин'],
      status_en: 'Active Coverage Zone — Scheduled Dispatch Available',
      status_ru: 'Зона обслуживания — Доступны плановые выезды',
      teams: 1
    },
    {
      id: 'kitsap',
      name_en: 'Kitsap',
      name_ru: 'Kitsap',
      path: 'M 315,295 L 400,295 L 415,405 L 315,420 Z',
      labelX: 355,
      labelY: 350,
      cities_en: ['Bremerton', 'Silverdale', 'Port Orchard', 'Poulsbo', 'Bainbridge Island'],
      cities_ru: ['Бремертон', 'Силвердейл', 'Порт-Орчард', 'Пулсбо', 'Бейнбридж-Айленд'],
      status_en: 'Premium Coverage Zone — 1-Day Response Guarantee',
      status_ru: 'Премиум-зона — Гарантия выезда за 1 день',
      teams: 2
    },
    {
      id: 'grays_harbor',
      name_en: 'Grays Harbor',
      name_ru: 'Grays Harbor',
      path: 'M 100,350 L 215,350 L 215,490 L 100,490 Z',
      labelX: 160,
      labelY: 425,
      cities_en: ['Aberdeen', 'Hoquiam', 'Ocean Shores', 'Montesano'],
      cities_ru: ['Абердин', 'Хокиам', 'Оушен-Шорс', 'Монтесано'],
      status_en: 'Active Coverage Zone — Scheduled Dispatch Available',
      status_ru: 'Зона обслуживания — Доступны плановые выезды',
      teams: 1
    },
    {
      id: 'jefferson',
      name_en: 'Jefferson',
      name_ru: 'Jefferson',
      path: 'M 90,265 L 315,265 L 315,350 L 90,350 Z',
      labelX: 200,
      labelY: 310,
      cities_en: ['Port Townsend', 'Quilcene', 'Brinnon', 'Port Ludlow'],
      cities_ru: ['Порт-Таунсенд', 'Куилсен', 'Бриннон', 'Порт-Ладлоу'],
      status_en: 'Active Coverage Zone — Scheduled Dispatch Available',
      status_ru: 'Зона обслуживания — Доступны плановые выезды',
      teams: 1
    },
    {
      id: 'clallam',
      name_en: 'Clallam',
      name_ru: 'Clallam',
      path: 'M 40,180 L 315,180 L 315,265 L 40,265 Z',
      labelX: 180,
      labelY: 225,
      cities_en: ['Port Angeles', 'Sequim', 'Forks', 'Sequim Bay'],
      cities_ru: ['Порт-Анджелес', 'Сквим', 'Форкс', 'Сквим-Бей'],
      status_en: 'Active Coverage Zone — Scheduled Dispatch Available',
      status_ru: 'Зона обслуживания — Доступны плановые выезды',
      teams: 1
    }
  ];

  const eligibleZipCodes = [
    '98033', '98034', '98052', '98053', '98004', '98005', '98006', '98007', '98008',
    '98101', '98102', '98103', '98105', '98115', '98125', '98133', '98144', '98116',
    '98074', '98075', '98055', '98056', '98058', '98059', '98030', '98031', '98032',
    '98042', '98402', '98403', '98405', '98406', '98407', '98409', '98011', '98072'
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    // Check if it's a 5-digit ZIP
    const isZip = /^\d{5}$/.test(query);

    if (isZip) {
      if (eligibleZipCodes.includes(query)) {
        setSearchResult({
          found: true,
          message: language === 'en'
            ? `ZIP Code ${query} is in our Premium Coverage Zone! Contact us for a free on-site engineering inspection.`
            : `Почтовый индекс ${query} входит в нашу зону обслуживания! Мы готовы бесплатно приехать на экспертизу.`
        });
      } else {
        if (query.startsWith('980') || query.startsWith('981') || query.startsWith('984')) {
          setSearchResult({
            found: true,
            message: language === 'en'
              ? `ZIP Code ${query} is in our Extended Service Area. Schedule an evaluation and we will dispatch a team.`
              : `Индекс ${query} находится в нашей расширенной зоне. Оставьте заявку, и мы согласуем выезд инженера.`
          });
        } else {
          setSearchResult({
            found: false,
            message: language === 'en'
              ? `ZIP Code ${query} is outside our current Western WA service boundaries. Please contact our office to discuss potential exceptions.`
              : `Индекс ${query} вне текущей зоны покрытия в Западном Вашингтоне. Пожалуйста, позвоните нам для обсуждения деталей.`
          });
        }
      }
    } else {
      // Search by county or city name
      const foundCounty = counties.find(
        (c) =>
          c.name_en.toLowerCase().includes(query) ||
          c.cities_en.some(city => city.toLowerCase().includes(query)) ||
          c.cities_ru.some(city => city.toLowerCase().includes(query))
      );

      if (foundCounty) {
        setSelectedCountyId(foundCounty.id);
        setSearchResult({
          found: true,
          message: language === 'en'
            ? `${foundCounty.name_en} County is fully covered by Banuart. Contact us to schedule inspection.`
            : `Округ ${foundCounty.name_ru} полностью обслуживается Banuart. Оставьте заявку для замера.`
        });
      } else {
        setSearchResult({
          found: false,
          message: language === 'en'
            ? `Location "${searchQuery}" is not in our standard database. Contact our coordinator to verify.`
            : `Локация "${searchQuery}" не найдена. Свяжитесь с нами для проверки возможности выезда.`
        });
      }
    }
  };

  const activeCounty = counties.find(c => c.id === selectedCountyId) || counties.find(c => c.id === 'king')!;

  return (
    <section id="coverage" className="py-24 bg-[#F5F2ED]/30 border-b border-[#1A1A1A]/10 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#5A5A40]"></span>
              <span className="font-sans-display text-[10px] uppercase tracking-[0.25em] text-[#5A5A40] font-bold">
                {language === 'en' ? 'Our Service Area Map' : 'Карта зоны обслуживания'}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight text-[#1A1A1A] mb-6 leading-tight">
              {language === 'en' ? (
                <>Puget Sound Coverage & <br />
                <span className="italic font-light text-[#5A5A40]">Western Washington Cities</span></>
              ) : (
                <>Зона покрытия в Сиэтле & <br />
                <span className="italic font-light text-[#5A5A40]">городах Западного Вашингтона</span></>
              )}
            </h2>
            <p className="font-sans text-[#1A1A1A]/70 text-sm leading-relaxed font-light max-w-2xl">
              {language === 'en'
                ? 'From our main office in Kirkland, Banuart LLC serves Western Washington counties shown in bright green. Click on any county on the map to verify detailed active coverage.'
                : 'Компания Banuart LLC выполняет работы на территории округов Западного Вашингтона, выделенных ярко-зеленым цветом. Кликните по любому округу на карте, чтобы посмотреть подробности.'}
            </p>
          </div>

          {/* Quick ZIP Code Checker */}
          <div className="lg:col-span-5 bg-white border border-[#1A1A1A]/10 p-6 md:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="font-display text-base font-semibold text-[#1A1A1A] mb-2 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#5A5A40] shrink-0" />
                {language === 'en' ? 'Check Your Location' : 'Проверить ваш адрес'}
              </h3>
              <p className="font-sans text-xs text-[#1A1A1A]/60 leading-relaxed font-light mb-4">
                {language === 'en' 
                  ? 'Enter your Seattle area ZIP code or city name to check instant team availability.' 
                  : 'Введите ваш почтовый 5-значный ZIP-код или название города в WA для проверки.'}
              </p>

              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/30" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={language === 'en' ? "e.g., 98033, Redmond, Bellevue" : "Например: 98052, Сиэтл"}
                    className="w-full bg-[#F5F2ED]/40 focus:bg-white border border-[#1A1A1A]/15 text-xs py-3 pl-9 pr-4 rounded-none focus:outline-none focus:border-[#5A5A40] transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#5A5A40] hover:bg-[#1A1A1A] text-white text-[10px] font-sans-display font-bold uppercase tracking-wider px-5 py-3 rounded-none transition-colors shrink-0"
                >
                  {language === 'en' ? 'Verify' : 'Проверить'}
                </button>
              </form>
            </div>

            {/* Search results banner */}
            <AnimatePresence mode="wait">
              {searchResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-[#1A1A1A]/10"
                >
                  <div className={`p-3.5 flex gap-2 text-xs font-sans ${searchResult.found ? 'bg-emerald-50 text-emerald-800 border-l-2 border-emerald-500' : 'bg-amber-50 text-amber-800 border-l-2 border-amber-500'}`}>
                    {searchResult.found ? (
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <span className="font-light leading-relaxed">{searchResult.message}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Map - Centered Full Width Layout */}
        <div className="w-full max-w-5xl mx-auto">
          
          {/* Interactive SVG Vector Map Panel */}
          <div className="bg-white border border-[#1A1A1A]/15 p-4 md:p-8 flex flex-col justify-between select-none relative overflow-hidden min-h-[500px] md:min-h-[580px] shadow-sm">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[9px] font-mono uppercase tracking-widest text-[#5A5A40] font-bold flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 animate-pulse" />
                  {language === 'en' ? 'Western Washington State Premium Coverage Map' : 'Карта покрытия Западного Вашингтона'}
                </span>
                <span className="text-[10px] text-[#5A5A40] font-bold bg-[#84BD00]/10 px-2.5 py-1 uppercase tracking-wider text-xs">
                  {language === 'en' ? '🟢 Active Areas' : '🟢 Обслуживаемые районы'}
                </span>
              </div>
            </div>

            {/* Custom SVG Washington State Counties - styled precisely like the reference image */}
            <div className="flex-1 w-full flex items-center justify-center py-4">
              <svg 
                viewBox="0 0 760 620" 
                className="w-full max-w-[680px] h-auto text-[#1A1A1A]"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Compass Marker top left */}
                <g transform="translate(45, 45)" opacity="0.8">
                  <path d="M 0,-15 L 4,0 L 0,-2 L -4,0 Z" fill="#1A1A1A" />
                  <path d="M 0,15 L 4,0 L 0,2 L -4,0 Z" fill="#84BD00" />
                  <circle cx="0" cy="0" r="1.5" fill="#FFFFFF" />
                  <text x="-4" y="-18" fontSize="8" fontWeight="bold" fontFamily="monospace">N</text>
                </g>

                {/* Ocean and Outer Background Regions - light pale color */}
                {/* Pacific Ocean & Strait Water area */}
                <path 
                  d="M 10,120 Q 30,140 15,220 Q 25,280 30,340 Q 20,400 35,460 L 10,500 L 10,610 L 150,610 L 150,490 L 90,490 L 90,350 L 40,265 L 40,180 Z" 
                  fill="#F5F2ED" 
                  opacity="0.5"
                />

                {/* Surrounding Non-Active Counties block (drawn in pale yellow-green #E2EFDA like in image) */}
                {/* Eastern WA / Cascade counties (Okanogan, Chelan, Kittitas, Yakima, Skamania) */}
                <path 
                  d="M 680,50 L 750,50 L 750,575 L 680,575 Z" 
                  fill="#E2EFDA" 
                  stroke="#FFFFFF" 
                  strokeWidth="2" 
                />
                <text x="715" y="110" fontSize="8" fill="#1A1A1A" opacity="0.3" textAnchor="middle" transform="rotate(90 715 110)">Okanogan / Chelan</text>
                <text x="715" y="320" fontSize="8" fill="#1A1A1A" opacity="0.3" textAnchor="middle" transform="rotate(90 715 320)">Kittitas / Yakima</text>

                {/* Vancouver Island / Canada top border */}
                <path 
                  d="M 40,50 L 680,50 L 680,10 L 40,10 Z" 
                  fill="#E2EFDA" 
                  stroke="#FFFFFF" 
                  strokeWidth="2" 
                />
                <text x="360" y="35" fontSize="8" fill="#1A1A1A" opacity="0.3" letterSpacing="2" textAnchor="middle">CANADA / STRAIT OF JUAN DE FUCA</text>

                {/* Southern counties (Cowlitz, Clark, Skamania, Pacific) */}
                <path 
                  d="M 260,575 L 680,575 L 680,610 L 260,610 Z" 
                  fill="#E2EFDA" 
                  stroke="#FFFFFF" 
                  strokeWidth="2" 
                />
                <text x="470" y="595" fontSize="8" fill="#1A1A1A" opacity="0.3" textAnchor="middle">Cowlitz / Clark / Skamania</text>

                <path 
                  d="M 100,490 L 260,490 L 260,575 L 100,575 Z" 
                  fill="#E2EFDA" 
                  stroke="#FFFFFF" 
                  strokeWidth="2" 
                />
                <text x="180" y="540" fontSize="8" fill="#1A1A1A" opacity="0.3" textAnchor="middle">Pacific</text>

                {/* San Juan Islands in Puget Sound */}
                <circle cx="345" cy="110" r="6" fill="#84BD00" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="330" cy="120" r="5" fill="#84BD00" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="355" cy="125" r="4.5" fill="#84BD00" stroke="#FFFFFF" strokeWidth="1" />
                <text x="345" y="98" fontSize="7" fill="#2D4B1F" fontWeight="bold" textAnchor="middle">San Juan</text>

                {/* Island County (Whidbey / Camano) */}
                <path 
                  d="M 370,165 Q 365,190 380,215 L 390,215 Q 380,190 385,165 Z" 
                  fill="#84BD00" 
                  stroke="#FFFFFF" 
                  strokeWidth="1.2" 
                />
                <text x="360" y="190" fontSize="7.5" fill="#2D4B1F" fontWeight="bold" textAnchor="end">Island</text>

                {/* Plotting the 12 Active Counties */}
                {counties.map((county) => {
                  const isSelected = county.id === selectedCountyId;
                  const isHovered = county.id === hoveredCountyId;
                  
                  // Reference image uses a bright lime green/grass green (#84BD00) for these primary counties
                  const fillColor = isSelected 
                    ? '#699900' // slightly darker green when selected
                    : (isHovered ? '#94D300' : '#84BD00'); // hover vs standard bright green

                  return (
                    <g 
                      key={county.id} 
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => setSelectedCountyId(county.id)}
                      onMouseEnter={() => setHoveredCountyId(county.id)}
                      onMouseLeave={() => setHoveredCountyId(null)}
                    >
                      {/* County Path Shape */}
                      <path 
                        d={county.path} 
                        fill={fillColor} 
                        stroke="#FFFFFF" 
                        strokeWidth="2" 
                        className="transition-colors duration-200"
                      />

                      {/* County Text Label (centered dark green font matching image) */}
                      <text 
                        x={county.labelX} 
                        y={county.labelY} 
                        fontSize="11.5" 
                        fontWeight="900" 
                        fontFamily="ui-sans-serif, system-ui, sans-serif"
                        fill="#2D4B1F" // dark green font color from the image
                        textAnchor="middle"
                        className="pointer-events-none select-none transition-all duration-200"
                        style={{ letterSpacing: '0.03em' }}
                      >
                        {county.name_en}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected County Bottom Information Banner - replacing the removed sidebar panel */}
            <div className="bg-[#1A1A1A] text-[#F5F2ED] p-6 mt-6 border-l-4 border-l-[#84BD00] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 bg-[#84BD00] rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-mono tracking-widest text-[#84BD00] uppercase font-bold">
                    {language === 'en' ? 'Selected Coverage Area' : 'Выбранная зона покрытия'}
                  </span>
                </div>
                <h4 className="font-display text-xl font-medium tracking-tight text-white mb-1.5">
                  {language === 'en' ? `${activeCounty.name_en} County` : `Округ ${activeCounty.name_ru}`}
                </h4>
                <p className="font-sans text-xs text-[#F5F2ED]/75 leading-relaxed font-light max-w-2xl">
                  <strong>{language === 'en' ? 'Active Cities:' : 'Обслуживаемые города:'}</strong>{' '}
                  {(language === 'en' ? activeCounty.cities_en : activeCounty.cities_ru).join(', ')}
                </p>
                <p className="font-mono text-[10px] text-[#84BD00] mt-2 tracking-wide uppercase">
                  ⚡ {language === 'en' ? activeCounty.status_en : activeCounty.status_ru}
                </p>
              </div>

              {/* Instant prefill button */}
              <div className="shrink-0">
                <button
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                      const commentInput = document.getElementById('field-comments') as HTMLTextAreaElement;
                      if (commentInput) {
                        commentInput.value = language === 'en'
                          ? `Hello! I live in ${activeCounty.name_en} County. I would like to schedule a foundation or structural inspection.`
                          : `Здравствуйте! Я проживаю в округе ${activeCounty.name_ru}. Хочу заказать замер или экспертизу фундамента.`;
                        commentInput.focus();
                      }
                    }
                  }}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#84BD00] hover:bg-white text-white hover:text-[#1A1A1A] text-[10px] font-sans-display font-bold uppercase tracking-[0.15em] rounded-none transition-all duration-300 shadow-sm"
                >
                  {language === 'en' ? 'Request Inspection Here' : 'Заказать замер здесь'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Map Legend Footer */}
            <div className="flex justify-between items-end border-t border-[#1A1A1A]/10 pt-4 mt-6">
              <div className="flex gap-4 text-[9px] font-mono text-[#1A1A1A]/60">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#84BD00] inline-block"></span>
                  <span>{language === 'en' ? 'Banuart Direct Coverage Zone' : 'Обслуживаемые округа Banuart'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#E2EFDA] inline-block"></span>
                  <span>{language === 'en' ? 'Extended Service Zone' : 'Соседние округа'}</span>
                </div>
              </div>
              <span className="text-[9px] font-mono text-[#1A1A1A]/40">
                © Banuart LLC • King, Snohomish, Pierce, Thurston & Puget Sound Counties
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
