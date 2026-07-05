import React, { useState } from 'react';
import { ContactMessage } from '../types';
import { Mail, Phone, Trash2, CheckCircle, Clock, Eye, AlertCircle, Sparkles } from 'lucide-react';

interface AdminInboxProps {
  messages: ContactMessage[];
  onMarkRead: (id: string) => void;
  onMarkReplied: (id: string) => void;
  onDelete: (id: string) => void;
  onAddSample: () => void;
  language: 'en' | 'ru';
}

export default function AdminInbox({
  messages,
  onMarkRead,
  onMarkReplied,
  onDelete,
  onAddSample,
  language,
}: AdminInboxProps) {
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);

  const selectedMessage = messages.find((m) => m.id === selectedMessageId);

  return (
    <section id="admin-inbox" className="py-20 bg-[#F5F2ED] border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block px-2.5 py-1 text-[9px] font-sans-display tracking-widest uppercase bg-[#1A1A1A] text-[#F5F2ED] rounded-none font-bold">
                {language === 'en' ? 'Administrative Portal' : 'Внутренний кабинет'}
              </span>
              <span className="h-[1px] w-8 bg-[#1A1A1A]/20"></span>
            </div>
            <h2 className="font-display text-3xl font-light tracking-tight text-[#1A1A1A]">
              {language === 'en' ? 'Leads & Inquiries Panel' : 'Панель лидов и заявок'}{' '}
              <span className="text-[#5A5A40] text-xl font-light italic">({messages.length})</span>
            </h2>
            <p className="font-sans text-[#1A1A1A]/60 text-xs md:text-sm leading-relaxed mt-1 font-light">
              {language === 'en'
                ? 'Internal section to monitor contact form submissions. Allows tracking client requests and foundation inquiries in real-time.'
                : 'Раздел для проверки работоспособности формы. Позволяет отслеживать новые обращения от потенциальных клиентов в реальном времени.'}
            </p>
          </div>
        </div>

        {/* Content layout */}
        {messages.length === 0 ? (
          <div className="bg-white/50 border border-[#1A1A1A]/10 rounded-none p-12 text-center max-w-2xl mx-auto">
            <div className="w-12 h-12 bg-[#1A1A1A]/5 text-[#5A5A40] flex items-center justify-center rounded-none mx-auto mb-4 border border-[#1A1A1A]/5">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-medium text-[#1A1A1A] mb-2">
              {language === 'en' ? 'No inquiries yet' : 'Заявок пока нет'}
            </h3>
            <p className="font-sans text-[#1A1A1A]/60 text-xs leading-relaxed mb-6 font-light">
              {language === 'en'
                ? 'Submit a test request using the contact form above, or click "Generate Demo Inquiry" to see the live updates.'
                : 'Отправьте тестовое сообщение через контактную форму выше или нажмите кнопку «Сгенерировать демо-заявку», чтобы увидеть работу панели в действии.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* List */}
            <div className="lg:col-span-7 bg-white/50 border border-[#1A1A1A]/10 rounded-none overflow-hidden" id="leads-list">
              <div className="divide-y divide-[#1A1A1A]/10">
                {messages.map((msg) => {
                  const isSelected = selectedMessageId === msg.id;
                  return (
                    <div
                      key={msg.id}
                      className={`p-5 transition-all cursor-pointer hover:bg-white flex items-start justify-between gap-4 ${
                        isSelected ? 'bg-white border-l-4 border-l-[#5A5A40]' : ''
                      } ${msg.status === 'new' ? 'font-medium' : ''}`}
                      onClick={() => {
                        setSelectedMessageId(msg.id);
                        if (msg.status === 'new') onMarkRead(msg.id);
                      }}
                      id={`msg-item-${msg.id}`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          {msg.status === 'new' && (
                            <span className="px-2 py-0.5 bg-[#1A1A1A] text-white text-[8px] font-sans-display font-bold uppercase tracking-widest rounded-none">
                              {language === 'en' ? 'NEW' : 'Новая'}
                            </span>
                          )}
                          {msg.status === 'replied' && (
                            <span className="px-2 py-0.5 bg-[#5A5A40]/10 text-[#5A5A40] text-[8px] font-sans-display font-bold uppercase tracking-widest rounded-none border border-[#5A5A40]/20">
                              {language === 'en' ? 'REPLIED' : 'Отвечено'}
                            </span>
                          )}
                          <span className="text-[10px] text-[#1A1A1A]/40 font-mono">
                            {new Date(msg.createdAt).toLocaleString(language === 'en' ? 'en-US' : 'ru-RU', {
                              hour: '2-digit',
                              minute: '2-digit',
                              day: '2-digit',
                              month: 'short',
                            })}
                          </span>
                        </div>
                        <h4 className="font-display text-base text-[#1A1A1A] truncate mb-1">
                          {msg.name} {msg.company ? `(${msg.company})` : ''}
                        </h4>
                        <p className="text-xs text-[#1A1A1A]/60 truncate mb-1">
                          {language === 'en' ? 'Subject' : 'Тема'}:{' '}
                          <span className="font-medium text-[#1A1A1A]">{msg.serviceType}</span>
                        </p>
                        <p className="text-xs text-[#1A1A1A]/40 line-clamp-1 italic font-light">
                          "{msg.message}"
                        </p>
                      </div>

                      {/* Micro actions */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(msg.id);
                            if (selectedMessageId === msg.id) setSelectedMessageId(null);
                          }}
                          className="p-1.5 text-[#1A1A1A]/40 hover:text-red-500 hover:bg-[#1A1A1A]/5 rounded-none transition-colors"
                          title={language === 'en' ? 'Delete inquiry' : 'Удалить заявку'}
                          id={`btn-delete-${msg.id}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Details Panel */}
            <div className="lg:col-span-5 bg-white border border-[#1A1A1A]/10 rounded-none p-6 sticky top-28" id="lead-details">
              {selectedMessage ? (
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1A1A1A]/10">
                    <h3 className="font-display text-lg font-medium text-[#1A1A1A]">
                      {language === 'en' ? 'Lead Details' : 'Карточка лида'}
                    </h3>
                    <span className="text-[10px] font-mono text-[#1A1A1A]/40">
                      ID: {selectedMessage.id.slice(0, 8)}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] block mb-1 font-bold">
                        {language === 'en' ? 'Client Name' : 'ФИО Клиента'}
                      </span>
                      <p className="text-sm font-semibold text-[#1A1A1A]">{selectedMessage.name}</p>
                    </div>

                    {selectedMessage.company && (
                      <div>
                        <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] block mb-1 font-bold">
                          {language === 'en' ? 'Location / Company' : 'Город / Организация'}
                        </span>
                        <p className="text-sm font-medium text-[#1A1A1A]/90">{selectedMessage.company}</p>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] block mb-1 font-bold">
                          {language === 'en' ? 'Email Address' : 'Эл. почта'}
                        </span>
                        <a
                          href={`mailto:${selectedMessage.email}`}
                          className="text-xs text-[#1A1A1A] hover:text-[#5A5A40] hover:underline flex items-center gap-1.5"
                        >
                          <Mail className="w-3.5 h-3.5 shrink-0 text-[#5A5A40]" />
                          <span className="truncate">{selectedMessage.email}</span>
                        </a>
                      </div>

                      <div>
                        <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] block mb-1 font-bold">
                          {language === 'en' ? 'Phone Number' : 'Телефон'}
                        </span>
                        {selectedMessage.phone ? (
                          <a
                            href={`tel:${selectedMessage.phone}`}
                            className="text-xs text-[#1A1A1A] hover:text-[#5A5A40] hover:underline flex items-center gap-1.5"
                          >
                            <Phone className="w-3.5 h-3.5 shrink-0 text-[#5A5A40]" />
                            <span>{selectedMessage.phone}</span>
                          </a>
                        ) : (
                          <span className="text-xs text-[#1A1A1A]/40 italic font-light">
                            {language === 'en' ? 'not specified' : 'не указан'}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] block mb-1 font-bold">
                        {language === 'en' ? 'Requested Service' : 'Тип запрашиваемой услуги'}
                      </span>
                      <span className="inline-block px-2.5 py-1 bg-[#F5F2ED] text-[#1A1A1A] border border-[#1A1A1A]/10 text-xs font-semibold rounded-none uppercase tracking-wider">
                        {selectedMessage.serviceType}
                      </span>
                    </div>

                    <div className="pt-2">
                      <span className="text-[9px] font-sans-display uppercase tracking-[0.2em] text-[#5A5A40] block mb-2 font-bold">
                        {language === 'en' ? 'Message Details' : 'Текст сообщения'}
                      </span>
                      <div className="bg-[#F5F2ED]/60 border border-[#1A1A1A]/10 p-4 rounded-none text-sm text-[#1A1A1A]/95 leading-relaxed font-display italic max-h-48 overflow-y-auto whitespace-pre-wrap">
                        "{selectedMessage.message}"
                      </div>
                    </div>
                  </div>

                  <div className="h-[1px] bg-[#1A1A1A]/10 my-6" />

                  {/* Actions inside detailed panel */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(language === 'en' ? 'Re: BaNuArt LLC Inquiry' : 'Ответ от Banuart LLC')}&body=${encodeURIComponent(language === 'en' ? `Hello ${selectedMessage.name},\n\nThank you for reaching out to BaNuArt LLC regarding: ${selectedMessage.serviceType}.\n\n` : `Здравствуйте, ${selectedMessage.name}!\n\nСпасибо за ваше обращение в компанию Banuart LLC по поводу услуги: ${selectedMessage.serviceType}.\n\n`)}`}
                      onClick={() => onMarkReplied(selectedMessage.id)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#5A5A40] hover:bg-[#1A1A1A] text-[#F5F2ED] text-[10px] font-sans-display font-bold uppercase tracking-[0.15em] rounded-none transition-colors text-center shadow-sm"
                      id="btn-reply-lead"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      {language === 'en' ? 'Reply via Email' : 'Ответить по Email'}
                    </a>
                    
                    {selectedMessage.status !== 'replied' && (
                      <button
                        onClick={() => onMarkReplied(selectedMessage.id)}
                        className="py-3 px-4 border border-[#1A1A1A]/20 hover:bg-[#F5F2ED] text-[#1A1A1A] text-[10px] font-sans-display font-bold uppercase tracking-[0.12em] rounded-none transition-all duration-300"
                        id="btn-mark-replied"
                        title={language === 'en' ? 'Mark as Replied' : 'Отметить отвеченным'}
                      >
                        <CheckCircle className="w-4 h-4 inline mr-1.5 shrink-0" />
                        {language === 'en' ? 'Mark Replied' : 'Уже отвечено'}
                      </button>
                    )}

                    <button
                      onClick={() => {
                        onDelete(selectedMessage.id);
                        setSelectedMessageId(null);
                      }}
                      className="px-4 py-3 border border-red-200 hover:border-red-400 bg-red-50/20 hover:bg-red-50 text-red-600 rounded-none transition-colors"
                      title={language === 'en' ? 'Delete lead' : 'Удалить лида'}
                    >
                      <Trash2 className="w-4 h-4 mx-auto" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-[#1A1A1A]/40 font-light">
                  <Eye className="w-6 h-6 mx-auto mb-3 text-[#5A5A40]" />
                  <p className="text-xs leading-normal">
                    {language === 'en' ? (
                      <>
                        Select an inquiry from the list on the left
                        <br />
                        to view full client details.
                      </>
                    ) : (
                      <>
                        Выберите заявку из списка слева,
                        <br />
                        чтобы просмотреть полную карточку клиента.
                      </>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
