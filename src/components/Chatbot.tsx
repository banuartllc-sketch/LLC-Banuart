import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, CornerDownLeft, HelpCircle, ArrowRight, User, DollarSign, Clock } from 'lucide-react';

interface ChatbotProps {
  language: 'en' | 'ru';
}

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

export default function Chatbot({ language }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const welcomeMessageEn = "Hello! I am Banuart's Virtual Assistant. How can I help you with your foundation or structural project today?";
  const welcomeMessageRu = "Здравствуйте! Я виртуальный ассистент Banuart. Чем я могу помочь вам с ремонтом фундамента или другими конструктивными работами сегодня?";

  const suggestedQuestionsEn = [
    { text: "What services do you offer?", action: "services" },
    { text: "How much does repair cost?", action: "pricing" },
    { text: "Who is the owner of Banuart?", action: "owner" },
    { text: "Working hours & coverage?", action: "hours" },
    { text: "How to book an inspection?", action: "book" }
  ];

  const suggestedQuestionsRu = [
    { text: "Какие услуги вы предлагаете?", action: "services" },
    { text: "Сколько стоит ремонт фундамента?", action: "pricing" },
    { text: "Кто владелец Banuart?", action: "owner" },
    { text: "Часы работы и где работаете?", action: "hours" },
    { text: "Как заказать замер фундамента?", action: "book" }
  ];

  // Initialize welcome message
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: language === 'en' ? welcomeMessageEn : welcomeMessageRu,
        timestamp: new Date()
      }
    ]);
  }, [language]);

  // Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSuggestionClick = (action: string, text: string) => {
    // Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);

    // Simulate bot reply delay
    setTimeout(() => {
      const botReplyText = getBotReply(action, language);
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botReplyText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    }, 450);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Simulate reply based on simple natural language parsing
    setTimeout(() => {
      const detectedAction = detectActionFromText(userText, language);
      const botReplyText = getBotReply(detectedAction, language);
      
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botReplyText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    }, 450);
  };

  const detectActionFromText = (text: string, lang: 'en' | 'ru'): string => {
    const t = text.toLowerCase();
    
    if (lang === 'en') {
      if (t.includes('price') || t.includes('cost') || t.includes('how much') || t.includes('quote') || t.includes('expensive') || t.includes('rate')) {
        return 'pricing';
      }
      if (t.includes('chyngyz') || t.includes('owner') || t.includes('founder') || t.includes('who') || t.includes('boss')) {
        return 'owner';
      }
      if (t.includes('hour') || t.includes('when') || t.includes('time') || t.includes('day') || t.includes('saturday') || t.includes('sunday') || t.includes('work') || t.includes('seattle') || t.includes('bellevue') || t.includes('kirkland')) {
        return 'hours';
      }
      if (t.includes('book') || t.includes('inspect') || t.includes('estimate') || t.includes('appointment') || t.includes('call') || t.includes('contact') || t.includes('phone')) {
        return 'book';
      }
      if (t.includes('crack') || t.includes('settle') || t.includes('tilt') || t.includes('window') || t.includes('door') || t.includes('warning') || t.includes('trouble') || t.includes('issue')) {
        return 'warning_signs';
      }
      return 'services'; // Default fallback action
    } else {
      if (t.includes('цена') || t.includes('цены') || t.includes('стоимост') || t.includes('сколько') || t.includes('прайс') || t.includes('бюджет')) {
        return 'pricing';
      }
      if (t.includes('чынгыз') || t.includes('владел') || t.includes('основат') || t.includes('кто') || t.includes('хозяин') || t.includes('директор')) {
        return 'owner';
      }
      if (t.includes('время') || t.includes('часы') || t.includes('работаете') || t.includes('суббот') || t.includes('воскрес') || t.includes('когда') || t.includes('где') || t.includes('сиэтл') || t.includes('вашингтон') || t.includes('округ')) {
        return 'hours';
      }
      if (t.includes('замер') || t.includes('заказать') || t.includes('заявк') || t.includes('вызвать') || t.includes('запись') || t.includes('телефон') || t.includes('контакт') || t.includes('экспертиз')) {
        return 'book';
      }
      if (t.includes('трещин') || t.includes('просел') || t.includes('двер') || t.includes('пол') || t.includes('колебан') || t.includes('стена') || t.includes('аварийн')) {
        return 'warning_signs';
      }
      return 'services'; // Default fallback action
    }
  };

  const getBotReply = (action: string, lang: 'en' | 'ru'): string => {
    if (lang === 'en') {
      switch (action) {
        case 'services':
          return "Banuart LLC offers professional-grade structural solutions: \n• Foundation Construction & Repair\n• House Lifting & Precision Leveling\n• Structural Beam & Post Replacement\n• Drainage Systems (French Drain, Downspout, Storm Connection)\n• Crawl Space Restoration & Encapsulation\n• Concrete Work (Slabs, Footings)\n• Structural Reinforcement & Wood Fences.";
        case 'pricing':
          return "Each project requires a custom structural engineering review. For reference, here are recent real projects we completed:\n• Kirkland Beam Replacement & Drainage: $18,200 (2024)\n• Redmond Drainage System: $12,000 (2024)\n• Renton Drainage & Structural Repair: $16,000\n• North Seattle House Lifting: $60,000 (2025)\n• Kent Crawl Space Restoration: $10,100\n• Redmond Wood Fence Installation: $9,500 (2025)\n\nFill out our Contact Form to get a precise customized inspection and estimate!";
        case 'owner':
          return "The founder and owner of Banuart LLC is Chyngyz Rakhatbek Uulu. He is a certified builder with a higher civil engineering degree and over 25 years of hands-on structural construction and heavy engineering experience. Chyngyz personally oversees projects to guarantee maximum safety and code-compliance.";
        case 'hours':
          return "Our working hours are Monday through Saturday, from 8:00 AM to 5:00 PM (Pacific Standard Time). We operate throughout Western Washington, including Seattle, Bellevue, Redmond, Kirkland, Tacoma, Kent, and Renton.";
        case 'book':
          return "We provide professional foundation inspections! To request a detailed consultation, simply scroll down to our 'Contact & Inspection Request' form, fill in your details, and submit. You can also review and reply to any messages in our Administrative Portal if you are testing the system.";
        case 'warning_signs':
          return "Common indicators of foundation distress include: diagonal cracks in drywall starting at door/window corners, brick mortar cracks, sticking doors or windows, sagging or sloping floors, and musty odors or water pooling in the crawlspace. We recommend immediate engineering inspections for these conditions.";
        default:
          return "Thank you for your message! Our expert team is ready to assist. Please fill out our contact form or let me know if you would like to know about our services, pricing, or working hours.";
      }
    } else {
      switch (action) {
        case 'services':
          return "Banuart LLC предоставляет профессиональные конструктивные решения:\n• Строительство и ремонт фундаментов\n• Подъем домов и высокоточное выравнивание каркасов\n• Замена несущих деревянных балок и опорных столбов\n• Устройство дренажных систем (Французский дренаж, ливневая канализация)\n• Ремонт и капсулирование подполий (Crawl Space)\n• Бетонные работы любой сложности (плиты, подушки, цоколи)\n• Установка деревянных заборов и подпорных стен.";
        case 'pricing':
          return "Стоимость каждого проекта рассчитывается индивидуально. Примерная стоимость наших недавних реальных работ для ориентира:\n• Киркленд — замена балок и дренаж: $18,200 (2024)\n• Редмонд — дренажная система: $12,000 (2024)\n• Рентон — дренаж и ремонт конструктива: $16,000\n• Сиэтл — подъем дома: $60,000 (2025)\n• Кент — восстановление подполья: $10,100\n• Редмонд — деревянный забор: $9,500 (2025)\n\nЗаполните форму обратной связи, чтобы заказать детальный сметный расчет!";
        case 'owner':
          return "Основателем и владельцем Banuart LLC является Чынгыз Рахатбек уулу. Он дипломированный строитель с высшим строительным образованием и обладает более чем 25-летним опытом практической работы в сфере капитального строительства и сложных инженерно-конструктивных работ.";
        case 'hours':
          return "Мы работаем с понедельника по субботу, с 08:00 до 17:00 (тихоокеанское время). Наша сервисная зона охватывает Западный Вашингтон: Сиэтл, Белвью, Редмонд, Киркленд, Такома, Кент и Рентон.";
        case 'book':
          return "Вы можете заказать профессиональную экспертизу фундамента! Для этого заполните форму внизу сайта в разделе «Контакты и Заявка на замер». Наш специалист свяжется с вами для согласования удобного времени.";
        case 'warning_signs':
          return "Ключевые признаки деформации дома: диагональные трещины в углах дверей и окон, трещины в кирпичной кладке, заклинивание оконных рам, уклон или прогиб полов, сырость и плесень в подполе здания. Рекомендуется безотлагательное проведение инженерного обследования.";
        default:
          return "Спасибо за ваше сообщение! Наша команда готова помочь вам с любым конструктивным вопросом. Пожалуйста, заполните форму обратной связи или выберите одну из подсказок ниже.";
      }
    }
  };

  const suggestions = language === 'en' ? suggestedQuestionsEn : suggestedQuestionsRu;

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-[#5A5A40] hover:bg-[#1A1A1A] text-white flex items-center justify-center shadow-lg transition-all duration-300 rounded-none focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/50 group"
          aria-label="Open Chatbot"
          id="btn-chatbot-toggle"
        >
          {isOpen ? (
            <X className="w-6 h-6 transition-transform duration-300 rotate-90" />
          ) : (
            <MessageSquare className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          )}
        </button>
      </div>

      {/* Chat window panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 w-[380px] max-w-[calc(100vw-48px)] h-[520px] bg-white border border-[#1A1A1A]/15 shadow-xl z-50 flex flex-col rounded-none"
            id="chatbot-window"
          >
            {/* Header */}
            <div className="bg-[#1A1A1A] text-[#F5F2ED] p-4 flex items-center justify-between border-b border-[#1A1A1A]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#5A5A40] flex items-center justify-center rounded-none font-display font-bold text-xs text-[#F5F2ED]">
                  B
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold tracking-wide">
                    {language === 'en' ? 'Banuart Assistant' : 'Ассистент Banuart'}
                  </h4>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] text-white/60 font-sans tracking-wide">
                      {language === 'en' ? 'Online' : 'В сети'}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/60 hover:text-white transition-colors"
                title={language === 'en' ? 'Close' : 'Закрыть'}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-4 bg-[#F5F2ED]/30 space-y-4">
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3.5 text-xs leading-relaxed whitespace-pre-wrap font-sans transition-all duration-200 ${
                        isBot
                          ? 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] rounded-none'
                          : 'bg-[#5A5A40] text-white rounded-none shadow-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions Panel */}
            <div className="border-t border-[#1A1A1A]/10 p-3 bg-white">
              <span className="text-[9px] font-sans-display uppercase tracking-wider text-[#5A5A40] font-bold block mb-2">
                {language === 'en' ? 'Suggested Topics' : 'Рекомендуемые темы'}
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(s.action, s.text)}
                    className="text-[10px] bg-[#F5F2ED] hover:bg-[#5A5A40]/10 border border-[#1A1A1A]/10 text-[#1A1A1A]/90 hover:text-[#1A1A1A] py-1.5 px-2.5 rounded-none transition-colors font-sans font-medium shrink-0"
                  >
                    {s.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form footer */}
            <form onSubmit={handleSendMessage} className="border-t border-[#1A1A1A]/10 p-3 flex gap-2 bg-[#F5F2ED]/10">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={language === 'en' ? "Ask a question..." : "Задать вопрос..."}
                className="flex-1 bg-white border border-[#1A1A1A]/15 text-xs p-2.5 rounded-none focus:outline-none focus:border-[#5A5A40] text-[#1A1A1A] placeholder-[#1A1A1A]/40 font-sans"
              />
              <button
                type="submit"
                className="bg-[#5A5A40] hover:bg-[#1A1A1A] text-white px-3 flex items-center justify-center transition-colors rounded-none shrink-0 focus:outline-none"
                title={language === 'en' ? 'Send' : 'Отправить'}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
