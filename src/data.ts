import { Service, PortfolioProject, Testimonial, FAQItem } from './types';

// ============================================================================
// ENGLISH DATA (PRIMARY)
// ============================================================================

export const SERVICES_EN: Service[] = [
  {
    id: 'new-foundations',
    title: 'New Foundations',
    description: 'Precision engineering, site excavation, and concrete pouring for new residential homes, additions, and detached structures.',
    fullDescription: 'We provide comprehensive concrete foundation construction services. From initial land grading and geotechnical preparation to steel rebar cage engineering, formwork installation, and pouring premium structural concrete mixes. We strictly comply with the International Residential Code (IRC) and Washington State Building Code, delivering perfect level tolerances and extreme durability.',
    features: [
      'Precision site layout, excavation, and laser-guided grading',
      'Engineered steel rebar reinforcement tying',
      'Monolithic slab-on-grade foundation construction',
      'Continuous concrete footings and stem wall foundations',
      'Integrated footing drains and perimeter damp-proofing systems'
    ],
    iconName: 'Hammer'
  },
  {
    id: 'foundation-repair',
    title: 'Foundation Repair & Underpinning',
    description: 'Structural leveling, settlement correction, crawlspace wall repair, and foundation crack stabilization.',
    fullDescription: 'Expert repair services for settling, shifting, or cracked concrete foundations. We diagnose the root cause of soil movement and structure settling, and implement robust corrective measures. These include installing helical piers to transfer weight to deep load-bearing strata, crawlspace stem wall stabilization, epoxy crack injection, and high-density polyurethane foam soil void filling.',
    features: [
      'Engineered structural evaluation and settlement monitoring',
      'Underpinning with heavy-duty steel helical and push piers',
      'Seismic retrofitting & concrete crawlspace wall reinforcement',
      'Slabjacking and high-density polyurethane void injection',
      'Structural epoxy and polyurethane foundation crack repair'
    ],
    iconName: 'Wrench'
  },
  {
    id: 'house-lifting',
    title: 'House Lifting & Leveling',
    description: 'Surgical elevation of homes using synchronized hydraulic jacking to replace rotted sill plates, support joists, or rebuild foundations.',
    fullDescription: 'We specialize in the safe, synchronized elevation of timber-frame, modular, and historical houses. Using unified hydraulic pump stations, we raise structures onto heavy structural steel beams and cribbing towers. This enables the completely safe replacement of rotted sill plates, floor frame reconstruction, or the total replacement/rebuilding of foundations beneath the standing house.',
    features: [
      'Unified synchronized hydraulic jacking systems',
      'Heavy-duty structural steel beam shoring & cribbing',
      'Rotted wood sill plate replacement with pressure-treated lumber',
      'Leveling of sagged floors & correction of structural slope',
      'Complete foundation replacement under suspended structures'
    ],
    iconName: 'ArrowUpFromLine'
  },
  {
    id: 'drainage-systems',
    title: 'Drainage & Waterproofing',
    description: 'Installation of perimeter French drains, crawlspace sump pumps, downspout runoff routing, and exterior foundation membranes.',
    fullDescription: 'Engineering and installation of advanced water mitigation systems to protect your home from heavy Pacific Northwest rainfall, rising water tables, and hydrostatic pressure. We install exterior French drains, dimpled air-gap waterproofing membranes, sub-floor sump pump systems, and subsurface downspout diversion channels to keep crawlspaces, basements, and soils completely dry.',
    features: [
      'Perimeter footing French drain installation',
      'Foundation wall damp-proofing coatings & dimpled drainage boards',
      'Sub-slab & crawlspace sump pumps with battery backups',
      'Downspout runoff diversion and catch basin installation',
      'Exterior swales and surface grading correction for drainage'
    ],
    iconName: 'Waves'
  },
  {
    id: 'crawlspace-repair',
    title: 'Crawlspace Encapsulation',
    description: 'Eradication of moisture and mold, sub-floor insulation upgrade, and heavy-duty vapor barrier sealing.',
    fullDescription: 'Comprehensive cleanout, mold remediation, and complete environmental control for your home\'s crawlspace—the most vital area of Pacific Northwest homes. We remove degraded insulation, moldy wood, and debris. We perform eco-friendly mold treatment, seal the ground and walls with a durable, puncture-resistant 20-mil vapor barrier, and install automatic dehumidifiers to guarantee clean air and low humidity.',
    features: [
      'Crawlspace cleanout, waste removal, and structural sanitization',
      'Eco-friendly mold remediation & antimicrobial wood sealing',
      'Premium 20-mil puncture-resistant vapor barrier encapsulation',
      'Sagging subfloor leveling and joist bracing',
      'Sump pump installation & high-efficiency crawlspace dehumidifiers'
    ],
    iconName: 'HardHat'
  },
  {
    id: 'fences',
    title: 'Retaining Walls & Fences',
    description: 'Construction of structural soil-retaining walls, premium cedar wood fences, and robust perimeter gates.',
    fullDescription: 'We design and engineer structural retaining walls and secure fences tailored to withstand hilly terrain and heavy Northwest rainfall. We construct structural concrete block, poured concrete, and timber retaining walls designed to stabilize slopes and maximize usable land. We also build premium cedar fences, horizontal panels, and custom driveway gates.',
    features: [
      'Engineered retaining walls (concrete block, poured concrete, timber)',
      'Premium cedar fencing with rot-resistant pressure-treated posts',
      'Post-in-ground concrete footings & steel brackets',
      'Slope stabilization, grading, and drainage backfill integration',
      'Custom horizontal slat fences, privacy barriers, and gates'
    ],
    iconName: 'Fence'
  },
  {
    id: 'demolition',
    title: 'Professional Demolition',
    description: 'Permitted demolition of structures, old concrete foundations, and hazardous accessory buildings with full recycling.',
    fullDescription: 'Permitted, safe, and clean demolition services for residential structures, old concrete foundations, garages, and accessory buildings. We manage full municipal permitting, utility disconnection coordination, safe material separation, and soil grading, leaving your site perfectly clear and ready for the next phase of construction.',
    features: [
      'Residential home, garage, ADU, and deck demolition',
      'Concrete foundation breaking, removal, and aggregate recycling',
      'Close-quarters hand-demolition for zero property damage',
      'Comprehensive site clearing, erosion control, and grading',
      'Permitting, utility coordination, and debris disposal'
    ],
    iconName: 'Trash2'
  },
  {
    id: 'excavation',
    title: 'Excavation & Site Prep',
    description: 'Precision land clearing, structural trenching, basement digging, and heavy soil grading.',
    fullDescription: 'Complete earthmoving and excavation services using our high-performance fleet of excavators and skid steers. We perform vertical site leveling, dig basements and crawlspaces, trench for underground utility lines (sewer, water, electric), and manage soil export and aggregate importing with tight tolerance controls.',
    features: [
      'Site clearing, brush removal, and vertical grading',
      'Basement, crawlspace, footing, and sewer trench excavation',
      'Driveway prep, crushed gravel, and structural fill compaction',
      'Silt fence installation and regulatory erosion control compliance',
      'Precision mechanical backfilling and excavation leveling'
    ],
    iconName: 'Construction'
  },
  {
    id: 'beam-post-replacement',
    title: 'Beam & Support Post Replacement',
    description: 'Replacement of rotted wooden beams, rim joists, and sagged columns with engineered timber or steel I-beams.',
    fullDescription: 'Professional structural framing and load-bearing wood repair. We safely support and shore your house\'s floor system while removing decayed timber girders, joists, or sill plates affected by moisture or wood-destroying organisms. We install engineered LVL lumber or structural steel I-beams, and erect heavy-duty adjustable steel post jacks on fresh concrete footings for permanent support.',
    features: [
      'Temporary structural shoring and safety support wall setup',
      'Engineered LVL beam and structural steel I-beam installations',
      'Surgical replacement of rotted rim joists, sill plates, and wood girders',
      'Adjustable heavy steel post jacks (support columns) on concrete pads',
      'Sagging floor leveling, slope correction, and bounce eradication'
    ],
    iconName: 'ShieldCheck'
  }
];

export const PORTFOLIO_EN: PortfolioProject[] = [
  {
    id: 'residence-twilight',
    title: 'Residential Elevation & Monolithic Slab Construction',
    category: 'House Lifting & Leveling',
    year: '2025',
    location: 'Seattle, WA (King County)',
    image: '/src/assets/images/house_lifting_project_1783181240920.jpg',
    description: 'A comprehensive structural jacking project to lift an 85-ton, two-story timber-frame home by 32 inches, allowing the demolition of a failing old river-rock foundation and the pouring of a new monolithic slab.',
    details: [
      'Engineered temporary structural shoring grid utilizing 24 steel I-beams (W12x30)',
      'Synchronized elevation of the structure using a unified hydraulic pump station with 12 jacks',
      'Removal and replacement of two rows of decayed sill plates with pressure-treated Douglas Fir',
      'Hydraulic hammer demolition and extraction of the old unreinforced foundation walls',
      'Dual-layer steel rebar reinforcement tying and pouring of a 12-inch monolithic concrete slab',
      'Gradual synchronized lowering of the house onto the new foundation with laser-level alignment'
    ]
  },
  {
    id: 'lounge-travertine',
    title: 'Historic Foundation Stabilization & Underpinning',
    category: 'Foundation Repair',
    year: '2025',
    location: 'Bellevue, WA (King County)',
    image: '/src/assets/images/foundation_repair_1783181253281.jpg',
    description: 'Stabilization of severe settlement cracks and soil subsidence on a premium brick mansion by installing deep steel helical piers and pouring a concrete reinforcement collar.',
    details: [
      'Geotechnical soil probe analysis to locate stable bearing soil at 15 feet',
      'High-pressure polyurethane injection to fill sub-soil voids under the basement floor',
      'Installation of 18 industrial-grade steel helical piers driven to a depth of 15 feet',
      'Heavy-duty steel support brackets integrated directly into the concrete foundation footings',
      'Construction of an engineered concrete reinforcement collar (foundation jacket) along the perimeter',
      'Structural crack epoxy-injection sealing and cosmetic masonry tuckpointing under warranty'
    ]
  },
  {
    id: 'coppermelt-stationery',
    title: 'Deep Perimeter Drainage & Foundation Waterproofing',
    category: 'Drainage & Waterproofing',
    year: '2024',
    location: 'Tacoma, WA (Pierce County)',
    image: '/src/assets/images/drainage_and_waterproofing_1783181266107.jpg',
    description: 'Complete water mitigation for a below-grade finished basement, eliminating recurring seasonal flooding through exterior excavation, waterproof membranes, and a French drain system.',
    details: [
      'Mechanical excavation of the foundation perimeter to a depth of 7.5 feet down to footings',
      'Abrasive cleaning and surface repair of the concrete foundation walls using non-shrink grout',
      'Application of a dual-coat elastomeric rubberized asphalt waterproofing membrane',
      'Installation of high-grade dimpled drainage board (Planter membrane) with filter fabric',
      'Placement of a 4-inch perforated drain pipe wrapped in washed gravel and drainage fabric',
      'Installation of multiple solid corner cleanouts and a heavy-duty sump pump basin with backup battery'
    ]
  },
  {
    id: 'digital-apex',
    title: 'Full Crawlspace Encapsulation & Beam Retrofitting',
    category: 'Crawlspace Encapsulation',
    year: '2026',
    location: 'Olympia, WA (Thurston County)',
    image: '/src/assets/images/crawlspace_encapsulation_1783181286503.jpg',
    description: 'Complete remediation of high humidity, mold, and sagging subfloors. Replaced rotted structural members and encapsulated the crawlspace with a premium vapor barrier.',
    details: [
      'Extraction of decayed fiberglass insulation, structural waste, and 2 inches of wet surface soil',
      'Eco-friendly mold remediation and antimicrobial spraying of all exposed joists and subflooring',
      'Surgical replacement of rotted floor joists and rim plates with structural pressure-treated lumber',
      'Installation of a heavy-duty, multi-layered 20-mil vapor barrier sealed 100% on the ground and stem walls',
      'Erection of adjustable heavy steel support columns (post jacks) on new concrete footing pads',
      'Installation of an energy-efficient crawlspace dehumidifier and automated ventilation controls'
    ]
  }
];

export const TESTIMONIALS_EN: Testimonial[] = [
  {
    id: 't-1',
    name: 'Nabil Latif',
    role: 'Homeowner',
    company: 'Kirkland, WA',
    quote: 'BaNuArt did an exceptional job with our structural beam replacement and drainage project ($18,200) in 2024. Their engineering precision, clear communication, and seamless execution solved our long-standing framing and crawlspace moisture issues once and for all.',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Sergey Chup',
    role: 'Property Owner',
    company: 'Redmond, WA',
    quote: 'We hired Banuart LLC twice—first for a drainage system in 2024 ($12,000) and later for a premium wood fence installation in 2025 ($9,500). In both cases, their work was flawless, code-compliant, and highly professional. Highly recommended!',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Vladimir Nebenzya',
    role: 'Homeowner',
    company: 'Renton, WA',
    quote: 'Outstanding work on our drainage & structural repair ($16,000). Banuart stabilized our shifting foundation and designed a flawless waterproofing setup. The basement has remained bone dry ever since.',
    rating: 5
  },
  {
    id: 't-4',
    name: 'Yolanda',
    role: 'Homeowner',
    company: 'Kent, WA',
    quote: 'Their structural stabilization team is unmatched. They leveled our sagging floors with absolute precision and secured the home\'s framing. A great team that operates with absolute mathematical accuracy.',
    rating: 5
  },
  {
    id: 't-5',
    name: 'Amazing Construction',
    role: 'General Contractor Partner',
    company: 'West Seattle, WA',
    quote: 'Banuart handled our concrete slab and sewer project ($23,500) with surgical care. The excavation, utility plumbing, and concrete finishing were completed to the highest structural standards. A reliable subcontractor!',
    rating: 5
  }
];

export const FAQS_EN: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Is house lifting safe for my drywall, windows, and interior finishes?',
    answer: 'Yes, completely safe! We use a state-of-the-art unified hydraulic jacking system. Unlike manual jacking, this computerized system synchronizes the elevation across all jacks, lifting the house uniformly at increments of 1/10th of an inch. This eliminates structural twisting, meaning your windows, glass doors, plaster, drywall, and tiles remain fully intact.'
  },
  {
    id: 'faq-2',
    question: 'How long does a complete foundation repair or house lift take?',
    answer: 'On average, a typical project involving lifting a wooden residential home, demolishing the old foundation, pouring a new concrete stem wall/slab, and lowering the home takes between 14 to 25 working days. This timeframe includes the necessary curing period for the concrete before we can safely set the house load back onto it.'
  },
  {
    id: 'faq-3',
    question: 'What are the main warning signs that my foundation needs repair?',
    answer: 'The primary warning signs include: vertical or horizontal cracks appearing in your concrete foundation walls; diagonal cracks in interior drywall above doors and windows; doors or windows that stick, drag, or fail to latch; sloping or sagging floors; and high humidity, standing water, or musty mildew smells in your crawlspace.'
  },
  {
    id: 'faq-4',
    question: 'Do you provide a warranty, and are you licensed and insured?',
    answer: 'Yes. We are a fully licensed, bonded, and insured structural contractor in Washington State (License: BANUASL*812K3). On all of our structural foundations, helical piers, house leveling, and crawlspace encapsulations, we provide an industry-leading written warranty of up to 5 years, giving you complete peace of mind.'
  }
];

// ============================================================================
// RUSSIAN DATA (SECONDARY)
// ============================================================================

export const SERVICES_RU: Service[] = [
  {
    id: 'new-foundations',
    title: 'Новые фундаменты',
    description: 'Проектирование, подготовка грунта и заливка сверхпрочного бетонного основания для новых домов, коттеджей и пристроек.',
    fullDescription: 'Мы выполняем полный комплекс работ по устройству фундаментов любой сложности: от геодезического анализа грунта и земляных работ до монтажа опалубки, вязки армированного каркаса и заливки товарного бетона высшего класса. Строго соблюдаем требования строительных кодексов США (IRC) и штата Вашингтон, гарантируя идеальную геометрию и долговечность основания вашего дома.',
    features: [
      'Геодезическая разметка, выемка грунта и лазерная планировка',
      'Вязка арматурного каркаса по инженерному проекту',
      'Заливка монолитных железобетонных плит (slab-on-grade) под ключ',
      'Обустройство ленточных и щелевых оснований',
      'Монтаж пристенных дренажей и гидроизоляции цоколя'
    ],
    iconName: 'Hammer'
  },
  {
    id: 'foundation-repair',
    title: 'Ремонт фундамента',
    description: 'Устранение трещин, укрепление несущей способности сваями, ликвидация просадки и капремонт аварийных оснований.',
    fullDescription: 'Профессиональное восстановление прочности поврежденного или разрушающегося фундамента. Мы проводим детальную диагностику причин усадки или растрескивания стен, выполняем локальное усиление бетонной ленты, цементацию пустот, монтаж буроинъекционных и винтовых свай, и устройство прочных железобетонных обойм, полностью останавливая деформации здания.',
    features: [
      'Диагностика деформаций основания и мониторинг трещин',
      'Усиление старых фундаментов винтовыми и стальными сваями (piers)',
      'Сейсмоусиление и конструктивная привязка подполий',
      'Инъектирование грунтов пенополиуретаном высокой плотности',
      'Структурная заделка трещин бетона эпоксидными составами'
    ],
    iconName: 'Wrench'
  },
  {
    id: 'house-lifting',
    title: 'Подъем домов',
    description: 'Контролируемый подъем зданий на гидравлических станциях для замены нижних венцов, лаг полов или полной замены фундамента.',
    fullDescription: 'Уникальная технология бережного, синхронизированного подъема деревянных, брусовых и каркасных строений. Мы вывешиваем дом на временные стальные балки с помощью высокоточных гидравлических домкратов. Это позволяет абсолютно безопасно заменить прогнившие нижние венцы, переделать лаги пола первого этажа, или полностью реконструировать фундамент под стоящим домом.',
    features: [
      'Синхронный подъем дома гидравлическими станциями',
      'Временное вывешивание здания на силовых стальных двутаврах',
      'Замена прогнивших деревянных венцов из лиственницы и сосны',
      'Выравнивание заваленных углов и исправление геометрии полов',
      'Подготовка дома к заливке нового монолитного фундамента'
    ],
    iconName: 'ArrowUpFromLine'
  },
  {
    id: 'drainage-systems',
    title: 'Дренажные системы',
    description: 'Устройство глубинного дренажа, пристенного водоотвода цоколей и ливневой канализации для защиты фундамента от влаги.',
    fullDescription: 'Проектирование и монтаж надежных систем водоотведения для защиты фундамента от разрушительного воздействия грунтовых, талых и дождевых вод. Мы осуществляем укладку кольцевого и пристенного дренажа, монтаж мембранной гидроизоляции, обустройство ревизионных колодцев и ливневой канализации, что предотвращает морозное пучение грунтов и затопление подвалов.',
    features: [
      'Монтаж пристенного французского дренажа цокольного этажа',
      'Укладка кольцевого дренажа фундамента с соблюдением уклонов',
      'Монтаж профилированных мембран и гидроизоляции стен',
      'Монтаж дождеприемников и системы ливневой канализации',
      'Установка накопительных колодцев и насосов (sump pumps)'
    ],
    iconName: 'Waves'
  },
  {
    id: 'crawlspace-repair',
    title: 'Капсулирование подполий',
    description: 'Санация цокольных пространств: ликвидация сырости, плесени, монтаж гидро-пароизоляционного капсулирования грунта.',
    fullDescription: 'Комплексный ремонт, очистка и оздоровление микроклимата в подполе (crawlspace) вашего дома. Мы удаляем скопившуюся влагу, плесень, зараженный грунт и мусор, проводим антисептическую обработку древесины. Осуществляем герметичное капсулирование грунта и стен прочной пароизоляционной мембраной, устанавливаем опорные домкраты для балок и настраиваем эффективную вентиляцию.',
    features: [
      'Очистка цокольного подполья от мусора и сырого грунта',
      'Антисептическая обработка от грибка и плесени',
      'Капсулирование подполья герметичной мембраной (20 мил)',
      'Установка металлических регулируемых опор под провисший пол',
      'Монтаж вентиляционных систем и осушителей воздуха'
    ],
    iconName: 'HardHat'
  },
  {
    id: 'fences',
    title: 'Заборы и подпорные стены',
    description: 'Строительство капитальных подпорных стен и деревянных ограждений из кедра на бетонных основаниях или столбах.',
    fullDescription: 'Проектирование и возведение долговечных подпорных стен для холмистых участков и эстетически привлекательных ограждений. Мы строим подпорные стены из бетона или блоков для удержания склонов на участках штата Вашингтон. Также устанавливаем премиум-заборы из кедра, защищенные от влаги северо-западного региона.',
    features: [
      'Заливка монолитных и блочных подпорных стен с дренажом',
      'Установка заборов из натурального красного кедра (Western Red Cedar)',
      'Монтаж металлических и деревянных опорных столбов в бетон',
      'Укрепление склонов, планировка террас и завоз грунта',
      'Калитки и ворота (распашные/откатные с автоматикой)'
    ],
    iconName: 'Fence'
  },
  {
    id: 'demolition',
    title: 'Демонтаж всех типов',
    description: 'Безопасный снос строений, демонтаж железобетонных фундаментов и вывоз строительного мусора.',
    fullDescription: 'Профессиональный демонтаж строений любого масштаба — от небольших деревянных построек и пристроек (ADU) до старых фундаментов и перекрытий. Оформляем необходимые разрешения (demolition permits), безопасно отключаем коммуникации, утилизируем мусор и производим финишную планировку участка.',
    features: [
      'Снос аварийных жилых домов, гаражей и хозпостроек',
      'Разрушение и демонтаж армированных бетонных фундаментов',
      'Бережная ручная разборка строений вблизи жилых зон',
      'Планирование и очистка территории после сноса',
      'Механизированная погрузка и вывоз строительного мусора'
    ],
    iconName: 'Trash2'
  },
  {
    id: 'excavation',
    title: 'Земляные работы',
    description: 'Механизированная разработка грунта, рытье котлованов под фундаменты, планировка рельефа и копка траншей.',
    fullDescription: 'Выполняем земляные работы любого объема и сложности с привлечением собственного парка спецтехники. Мы осуществляем вертикальную планировку и выравнивание территории, рытье котлованов под монолитные плиты и подвалы, разработку траншей под инженерные сети, водопровод и дренажные коллекторы с ювелирной точностью.',
    features: [
      'Вертикальная планировка и выравнивание рельефа участка',
      'Рытье котлованов под фундаменты, бассейны и септики',
      'Копка траншей под кабели, водопровод и дренаж',
      'Распределение и уплотнение песка, щебня, плодородного грунта',
      'Погрузка и вывоз лишней земли с территории объекта'
    ],
    iconName: 'Construction'
  },
  {
    id: 'beam-post-replacement',
    title: 'Замена балок и опорных столбов',
    description: 'Замена прогнивших несущих деревянных балок, лаг пола, монтаж стальных двутавров и регулировка опорных колонн.',
    fullDescription: 'Комплексный ремонт несущей силовой рамы здания. Мы выполняем разгрузку несущих перекрытий методом вывешивания, заменяем поврежденные гнилью или шашелем деревянные балки, монтируем прочные металлические двутавры взамен ослабленных элементов перекрытия. Устанавливаем новые металлические опорные столбы с винтовыми компенсаторами усадки.',
    features: [
      'Замена прогнивших несущих балок перекрытий',
      'Установка стальных двутавров или бруса LVL взамен разрушенных балок',
      'Полная замена лаг пола первого этажа и черновых полов',
      'Установка опорных металлических колонн с компенсаторами усадки',
      'Устранение провисаний пола и скрипа при ходьбе'
    ],
    iconName: 'ShieldCheck'
  }
];

export const PORTFOLIO_RU: PortfolioProject[] = [
  {
    id: 'residence-twilight',
    title: 'Подъем резиденции и устройство новой плиты',
    category: 'Подъем домов',
    year: '2025',
    location: 'Сиэтл, шт. Вашингтон (округ Кинг)',
    image: '/src/assets/images/house_lifting_project_1783181240920.jpg',
    description: 'Комплексный подъем двухэтажного деревянного дома весом 85 тонн на высоту 80 см для демонтажа разрушенного старого фундамента и заливки новой монолитной плиты.',
    details: [
      'Монтаж временной силовой рамы из 24 стальных двутавровых балок марки W12x30',
      'Синхронизированный подъем здания с использованием гидравлической станции на 12 домкратов',
      'Замена двух нижних гнилых венцов из бруса лиственницы по всему периметру дома',
      'Разрушение гидромолотом старого бутобетонного фундамента глубокого заложения',
      'Армирование в два слоя и заливка монолитной плиты толщиной 300 мм с гидроизоляцией',
      'Аккуратное опускание дома на готовое основание и проверка горизонта лазерным нивелиром'
    ]
  },
  {
    id: 'lounge-travertine',
    title: 'Усиление фундамента загородного особняка',
    category: 'Ремонт фундамента',
    year: '2025',
    location: 'Белвью, шт. Вашингтон (округ Кинг)',
    image: '/src/assets/images/foundation_repair_1783181253281.jpg',
    description: 'Устранение сквозных трещин и прекращение неравномерной усадки фундамента кирпичного особняка путем монтажа буроинъекционных свай и обустройства железобетонного обойного пояса.',
    details: [
      'Инженерно-геологическое сканирование грунтов для выявления пустот под подошвой фундамента',
      'Инъектирование укрепляющих полимерных и цементирующих составов в ослабленный грунт',
      'Установка 18 винтовых стальных свай на глубину 4.5 метров до плотных слоев грунта',
      'Устройство монолитного железобетонного обойного пояса (рубашки) по периметру здания',
      'Герметизация и прочностная расшивка трещин в кирпичных стенах здания под давлением',
      'Установка деформационных маяков и долгосрочная гарантия стабильности дома'
    ]
  },
  {
    id: 'coppermelt-stationery',
    title: 'Пристенный дренаж и гидроизоляция цоколя',
    category: 'Дренажные системы',
    year: '2024',
    location: 'Такома, шт. Вашингтон (округ Пирс)',
    image: '/src/assets/images/drainage_and_waterproofing_1783181266107.jpg',
    description: 'Надежная защита обитаемого цокольного этажа от подтопления грунтовыми водами путем монтажа обмазочной гидроизоляции и укладки пристенной дренажной системы французского типа.',
    details: [
      'Механизированная выемка грунта вокруг фундамента на глубину 2.2 метра до подошвы',
      'Пескоструйная очистка бетонных стен цоколя и заделка раковин безусадочным составом',
      'Нанесение двух слоев эластичной битумно-полимерной гидроизоляционной мастики',
      'Укладка профилированной дренажной мембраны Planter с геотекстильным фильтром',
      'Монтаж дренажной трубы диаметром 110 мм в гравийной обсыпке и обертке геотекстилем',
      'Устройство ревизионных колодцев на углах дома и монтаж сборного колодца с насосом'
    ]
  },
  {
    id: 'digital-apex',
    title: 'Герметизация подполья и замена опорных балок',
    category: 'Ремонт и очистка подполий',
    year: '2026',
    location: 'Олимпия, шт. Вашингтон (округ Терстон)',
    image: '/src/assets/images/crawlspace_encapsulation_1783181286503.jpg',
    description: 'Ликвидация постоянной сырости, плесени и скрипа полов первого этажа: капитальная замена прогнивших балок перекрытия и герметичное капсулирование грунта мембраной.',
    details: [
      'Полная очистка подполья от строительного мусора, старых досок и верхнего влажного слоя грунта',
      'Антисептическая и огнебиозащитная обработка всех деревянных конструкций перекрытия',
      'Вывешивание пола и замена поврежденных гнилью деревянных лаг на балки из сухого бруса',
      'Монтаж прочной армированной гидро-пароизоляционной мембраны толщиной 20 мил на грунт и стены',
      'Установка регулируемых металлических опорных столбов (post jacks) для поддержки перекрытий',
      'Обустройство приточно-вытяжных продухов и монтаж автоматического осушителя воздуха'
    ]
  }
];

export const TESTIMONIALS_RU: Testimonial[] = [
  {
    id: 't-1',
    name: 'Набиль Латиф',
    role: 'Владелец дома',
    company: 'Киркленд, шт. Вашингтон',
    quote: 'BanuArt провели безупречную работу по замене несущих балок и устройству дренажа ($18,200) в 2024 году. Их инженерная точность, прозрачная коммуникация и профессиональное исполнение раз и навсегда решили наши проблемы с перекосом рамы и влажностью подполья.',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Сергей Чуп',
    role: 'Владелец недвижимости',
    company: 'Редмонд, шт. Вашингтон',
    quote: 'Мы дважды обращались в Banuart LLC: сначала для монтажа дренажной системы в 2024 году ($12,000), а затем для установки качественного деревянного забора в 2025 году ($9,500). В обоих случаях работа была выполнена идеально и строго по регламенту.',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Владимир Небензя',
    role: 'Домовладелец',
    company: 'Рентон, шт. Вашингтон',
    quote: 'Выдающийся результат по ремонту дренажа и восстановлению несущих конструкций ($16,000). Команда Banuart полностью стабилизировала просевший угол фундамента и уложила гидроизоляцию. В подвале теперь абсолютно сухо.',
    rating: 5
  },
  {
    id: 't-4',
    name: 'Йоланда',
    role: 'Домовладелица',
    company: 'Кент, шт. Вашингтон',
    quote: 'Их мастера по стабилизации конструкций просто лучшие. Они выровняли наши наклонные полы с абсолютной точностью и укрепили весь каркас дома в Кенте. Высококлассная команда, действующая с математической точностью.',
    rating: 5
  },
  {
    id: 't-5',
    name: 'Amazing Construction',
    role: 'Строительный партнер',
    company: 'Западный Сиэтл, шт. Вашингтон',
    quote: 'Компания Banuart выполнила для нас работы по заливке бетонной плиты и прокладке канализации ($23,500) с хирургической аккуратностью. Земляные работы и бетонирование выполнены по высшим стандартам. Рекомендуем как надежного партнера!',
    rating: 5
  }
];

export const FAQS_RU: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Безопасен ли подъем дома для внутренней отделки и окон?',
    answer: 'Да, абсолютно безопасен. Мы используем современную гидравлическую систему синхронного подъема. Все домкраты работают согласованно под управлением автоматики, поднимая дом равномерно — шаг за шагом на 1-2 см. Это исключает перекосы, благодаря чему окна, двери, гипсокартонные перегородки и кафельная плитка остаются в полной сохранности.'
  },
  {
    id: 'faq-2',
    question: 'Сколько времени занимает замена фундамента или подъем дома?',
    answer: 'В среднем работы по подъему деревянного дома, демонтажу старого фундамента и заливке новой монолитной железобетонной плиты занимают от 14 до 25 рабочих дней, включая время набора прочности бетона, необходимой для безопасного опускания строения на новое основание.'
  },
  {
    id: 'faq-3',
    question: 'Какие признаки указывают на то, что фундаменту нужен срочный ремонт?',
    answer: 'Основными сигналами являются: появление сквозных трещин на цоколе или деревянных стенах; заклинивание оконных рам и межкомнатных дверей; просадка одного из углов здания; скрип или видимый прогиб полов первого этажа; появление влаги, плесени или затхлого запаха в подполе (crawlspace).'
  },
  {
    id: 'faq-4',
    question: 'Даете ли вы официальную гарантию на свои работы?',
    answer: 'Да, на все выполненные работы по заливке новых фундаментов, ремонту, подъему зданий, замене несущих балок и монтажу дренажных систем мы предоставляем официальную письменную гарантию по договору сроком до 5 лет. Мы дорожим своей репутацией и полностью уверены в надежности инженерных решений.'
  }
];

// Fallbacks for backward compatibility
export const SERVICES = SERVICES_EN;
export const PORTFOLIO = PORTFOLIO_EN;
export const TESTIMONIALS = TESTIMONIALS_EN;
export const FAQS = FAQS_EN;
