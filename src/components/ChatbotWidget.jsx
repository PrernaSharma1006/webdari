import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  ArrowRight,
  RefreshCw,
  Clock,
  User,
  Mail,
  ChevronRight,
  MessageCircle,
  HelpCircle
} from 'lucide-react';

const PREMADE_FAQS = [
  {
    id: 'websites',
    question: '💻 How fast can you build my website?',
    answer: 'Our Starter Landing Pages go live in just 6–7 days! For bespoke multi-page business websites (up to 5 pages), turnaround is 10–12 days. Every website includes high-speed cloud hosting, Free SSL security, direct WhatsApp click-to-chat, and 1 full month of free technical support.',
    followUp: ['💰 What are your pricing packages?', '📞 Request a Free Callback / Strategy Call']
  },
  {
    id: 'ugc',
    question: '🎬 How do your UGC Creator Video Ads work?',
    answer: 'Our network of creators script, shoot, and edit high-retention vertical (9:16) video ads crafted specifically for Meta Ads, Instagram Reels, and YouTube Shorts. They include hook-based scripts, animated captions, and commercial rights—proven to generate up to 4.2x higher conversions than traditional static ads.',
    followUp: ['📱 What is included in Social Media Handling?', '📞 Request a Free Callback / Strategy Call']
  },
  {
    id: 'socials',
    question: '📱 What is included in Social Media Handling?',
    answer: 'We handle everything from start to finish: monthly content planning, custom post & carousel graphic design, viral trend-jacking Reels, industry caption copywriting, and active daily DM/Comment management (all 7 days, including Sundays) so your inbound leads never go cold.',
    followUp: ['💰 What are your pricing packages?', '📞 Request a Free Callback / Strategy Call']
  },
  {
    id: 'pricing',
    question: '💰 What are your pricing packages?',
    answer: 'We offer clear, transparent packages:\n• Website Creation: From ₹8,500 for high-converting 1-page sites.\n• UGC Video Packs: From ₹8,000 for 4 custom creator videos.\n• Social Media Handling: From ₹10,000/month for complete execution.\n• Combo Growth Bundles also available at discounted launch rates!',
    followUp: ['💻 How fast can you build my website?', '📞 Request a Free Callback / Strategy Call']
  },
  {
    id: 'custom_domain',
    question: '🌐 Will I own my domain and website?',
    answer: 'Yes, 100%! You have full ownership of your domain and website assets. We set up everything cleanly on high-speed cloud infrastructure with no hidden recurring lock-ins.',
    followUp: ['📞 Request a Free Callback / Strategy Call', '💬 Ask another question']
  }
];

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showFaqs, setShowFaqs] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Hi there! 👋 Welcome to WebDari. How can we help your business build a stronger online presence today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leadStage, setLeadStage] = useState('browsing'); // 'browsing' | 'form' | 'submitted'
  const [leadData, setLeadData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceInterest: 'General Inquiry',
    notes: ''
  });
  const [fieldErrors, setFieldErrors] = useState({ name: '', phone: '' });
  const [touched, setTouched] = useState({ name: false, phone: false });
  const [formError, setFormError] = useState('');
  const [inputVal, setInputVal] = useState('');
  const chatBottomRef = useRef(null);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, leadStage]);

  const validateField = (fieldName, val) => {
    let err = '';
    if (fieldName === 'name') {
      const trimmed = val.trim();
      if (!trimmed) {
        err = 'Please enter your Name.';
      } else if (trimmed.length < 2) {
        err = 'Name must be at least 2 characters.';
      }
    } else if (fieldName === 'phone') {
      const digits = val.replace(/\D/g, '');
      if (!val.trim()) {
        err = 'Please enter your Mobile/WhatsApp number.';
      } else if (digits.length < 10) {
        err = 'Please enter a valid 10-digit mobile number.';
      }
    }
    return err;
  };

  const handleNameChange = (e) => {
    const sanitized = e.target.value.replace(/[^a-zA-Z\s'.]/g, '');
    setLeadData((prev) => ({ ...prev, name: sanitized }));
    if (touched.name) {
      const err = validateField('name', sanitized);
      setFieldErrors((prev) => ({ ...prev, name: err }));
    }
  };

  const handlePhoneChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setLeadData((prev) => ({ ...prev, phone: digitsOnly }));
    if (touched.phone) {
      const err = validateField('phone', digitsOnly);
      setFieldErrors((prev) => ({ ...prev, phone: err }));
    }
  };

  const handleBlur = (fieldName) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    const err = validateField(fieldName, leadData[fieldName]);
    setFieldErrors((prev) => ({ ...prev, [fieldName]: err }));
  };

  const addBotMessage = (text, delay = 450) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, delay);
  };

  const addUserMessage = (text) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleSelectFaq = (faq) => {
    setHasInteracted(true);
    addUserMessage(faq.question);
    addBotMessage(faq.answer, 400);
  };

  const handleStartLeadCapture = (service = 'General Inquiry') => {
    setHasInteracted(true);
    setFormError('');
    setFieldErrors({ name: '', phone: '' });
    setTouched({ name: false, phone: false });
    addUserMessage("📞 I would like to request a callback / free strategy session.");
    setLeadData((prev) => ({ ...prev, serviceInterest: service }));
    setLeadStage('form');
    addBotMessage("Wonderful! Please enter your details in the form below so our founders can connect with you directly. 👇", 400);
  };

  const handleLeadFormSubmit = async (e) => {
    if (e) e.preventDefault();
    setTouched({ name: true, phone: true });
    const nameErr = validateField('name', leadData.name);
    const phoneErr = validateField('phone', leadData.phone);

    if (nameErr || phoneErr) {
      setFieldErrors({ name: nameErr, phone: phoneErr });
      setFormError(nameErr || phoneErr);
      return;
    }

    setFormError('');
    setFieldErrors({ name: '', phone: '' });
    setIsSubmitting(true);

    // Compile entire chat history transcript
    const transcript = messages
      .map((m) => `[${m.sender.toUpperCase()} - ${m.time}]: ${m.text}`)
      .join('\n\n') + `\n\n[USER - Lead Form Submitted]:\nName: ${leadData.name}\nPhone: ${leadData.phone}\nGoal/Requirement: ${leadData.notes || 'None specified'}`;

    const payload = {
      _subject: `💬 WebDari Chatbot Callback: ${leadData.name} (${leadData.phone})`,
      _template: "table",
      customerName: leadData.name,
      phoneContact: leadData.phone,
      primaryGoal: leadData.notes || "Free Strategy Callback Request",
      fullChatTranscript: transcript,
      leadSource: "WebDari AI Chatbot Inline Form",
      submittedAt: new Date().toLocaleString()
    };

    try {
      await fetch("https://formsubmit.co/ajax/webdarimail@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.log("Chat transcript logged:", err);
    } finally {
      setIsSubmitting(false);
      setLeadStage('submitted');
      addBotMessage(`🎉 Thank you, ${leadData.name}! Your callback request has been sent to our leadership team. We will call/WhatsApp you shortly at ${leadData.phone}.`, 400);
    }
  };

  const handleResetChat = () => {
    setLeadStage('browsing');
    setLeadData({ name: '', phone: '', email: '', serviceInterest: 'General Inquiry', notes: '' });
    setFieldErrors({ name: '', phone: '' });
    setTouched({ name: false, phone: false });
    setFormError('');
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: "Hi again! 👋 What would you like to know about WebDari?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleCustomSubmit = async (e) => {
    e.preventDefault();
    const val = inputVal.trim();
    if (!val) return;

    // Freeform custom / random question typed by the user
    addUserMessage(val);
    setInputVal('');
    setIsTyping(true);

    // Intelligent Semantic Answer Generator for WebDari
    setTimeout(() => {
      setIsTyping(false);
      const lower = val.toLowerCase();
      const trimmed = lower.trim();
      let reply = "";
      const words = trimmed.split(/\s+/);
      const isGreeting = /^(hi|hello|hey|heyy|heyyy|hii|hiii|namaste|hola|yo|good morning|good evening|good afternoon|greeting|greetings|sup|hoi)$/i.test(trimmed) || (words.length <= 2 && /^(hi|hello|hey|namaste|hola)$/i.test(words[0]));
      const isHowAreYou = /^(how are you|how r u|how are u|how's it going|whats up|what's up|wassup)/i.test(trimmed);
      const isThanks = /^(thanks|thank you|thx|tq|ty|thank u)/i.test(trimmed);
      const isBye = /^(bye|goodbye|cya|see you|tata)/i.test(trimmed);
      const isCallbackReq = /(callback|call me|contact me|talk to|book call|strategy call|call back|reach me|phone me)/i.test(trimmed);

      if (isCallbackReq) {
        setLeadStage('form');
        reply = "We'd love to call you! Please fill in your name, phone number, and goals in the form above/below so our team can reach out right away. 👇";
      } else if (isGreeting) {
        reply = "Hello! 👋 How may I help you today?";
      } else if (isHowAreYou) {
        reply = "I'm doing fantastic, thank you! 😊 Ready to help your business build a stronger online presence. What project or service are you exploring today?";
      } else if (isThanks) {
        reply = "You're very welcome! Let me know if you need anything else or if you'd like to book a quick 1-on-1 strategy session with our team. 🚀";
      } else if (isBye) {
        reply = "Have a wonderful day ahead! Whenever you're ready to scale your online presence, WebDari is always here for you. 👋";
      } else if (lower.includes('clinic') || lower.includes('doctor') || lower.includes('dentist') || lower.includes('hospital') || lower.includes('patient') || lower.includes('derma')) {
        reply = "Great question! For clinics and doctors, we build sub-second loading booking websites with automated 1-click WhatsApp appointment routing and local Google Maps SEO. We also produce educational patient Reels that build instant trust and attract 15–20 high-value patient inquiries every month.";
      } else if (lower.includes('seo') || lower.includes('google') || lower.includes('rank') || lower.includes('search')) {
        reply = "Every website we build at WebDari comes with built-in technical Google SEO, meta structure, OpenGraph tags, schema markup, and speed optimization so your business ranks high when customers search locally.";
      } else if (lower.includes('wordpress') || lower.includes('shopify') || lower.includes('wix') || lower.includes('react') || lower.includes('tech stack')) {
        reply = "Unlike slow, heavy WordPress or Wix templates that crash under high traffic, we build custom high-performance web architectures using React, Tailwind, and Edge Cloud hosting. This ensures your pages load in under 1 second with 99.99% uptime and zero security vulnerabilities.";
      } else if (lower.includes('cost') || lower.includes('price') || lower.includes('rate') || lower.includes('charges') || lower.includes('budget') || lower.includes('kitna')) {
        reply = "Our pricing is transparent and ROI-focused:\n• Starter Landing Pages: ₹8,500 – ₹10,000 (Launch in 6–7 days)\n• Complete Business Websites: ₹18,500 – ₹22,000 (10–12 days)\n• UGC Video Packs: ₹8,000 – ₹16,000\n• Full Social Media Management: ₹10,000 – ₹20,000/mo\n\nWould you like a custom quote for your specific business?";
      } else if (lower.includes('time') || lower.includes('how long') || lower.includes('days') || lower.includes('turnaround') || lower.includes('duration')) {
        reply = "We are built for speed! Our Starter Landing Pages launch in 6–7 days, and full multi-page business websites go live in 10–12 days. UGC creator videos are delivered in 5–7 days.";
      } else if (lower.includes('ugc') || lower.includes('video') || lower.includes('reel') || lower.includes('creator') || lower.includes('tiktok') || lower.includes('shorts')) {
        reply = "Our UGC (User Generated Content) engine creates high-converting 9:16 vertical creator video ads with hook-based scripts, animated captions, and commercial usage rights. They feel authentic and outperform traditional studio ads by up to 4.2x on Meta and Instagram.";
      } else if (lower.includes('social') || lower.includes('instagram') || lower.includes('linkedin') || lower.includes('post') || lower.includes('management')) {
        reply = "Our Social Media Handling is 100% done-for-you: we create monthly content plans, design graphics/carousels, shoot viral Reels, write captions, research hashtags, and handle active DM/Comment management all 7 days a week.";
      } else if (lower.includes('contact') || lower.includes('call') || lower.includes('phone') || lower.includes('number') || lower.includes('whatsapp') || lower.includes('talk')) {
        reply = "You can reach our leadership team directly via:\n📞 Call: +91 83778 66258\n💬 WhatsApp: +91 83778 66258\n✉️ Email: webdarimail@gmail.com\n\nOr click below to request an instant callback!";
      } else if (lower.includes('ecommerce') || lower.includes('d2c') || lower.includes('shop') || lower.includes('payment') || lower.includes('razorpay') || lower.includes('stripe')) {
        reply = "Yes! We build high-converting D2C stores and service catalogs with integrated payment gateways (UPI, Credit/Debit Cards, NetBanking, Razorpay, Stripe) and automated WhatsApp order notifications.";
      } else if (lower.includes('poland') || lower.includes('international') || lower.includes('europe') || lower.includes('us') || lower.includes('uk') || lower.includes('global') || lower.includes('dollar') || lower.includes('euro')) {
        reply = "Yes! We work with international businesses and clinics across Poland, Europe, the US, and the UK, providing multi-language websites, global CDN delivery, and international payment options (Wise, Stripe, PayPal).";
      } else if (lower.includes('who are you') || lower.includes('what is webdari') || lower.includes('about') || lower.includes('agency')) {
        reply = "WebDari (वेब-दारी) is a modern digital agency that bridges the gap between traditional businesses and online dominance. We empower brands with custom websites, high-converting UGC video ads, and full-funnel social media management.";
      } else {
        reply = `That is a great question! At WebDari, we tailor our custom websites, UGC creator video ads, and social growth strategies specifically around your business goals.\n\nWould you like our founders to review your business and give you a free growth roadmap over a quick 10-minute call?`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 550);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-end gap-3 pointer-events-auto select-none">
        {/* Circular Floating Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`relative w-14 h-14 sm:w-15 sm:h-15 rounded-full shadow-2xl flex items-center justify-center transition-colors cursor-pointer ${
            isOpen 
              ? 'bg-[#1E293B] text-white border border-slate-700' 
              : 'bg-[#1B64F2] text-white shadow-blue-500/35 hover:bg-blue-600'
          }`}
          aria-label="Toggle WebDari Chat Assistant"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageSquare className="w-6 h-6 fill-current" />
              <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
            </>
          )}
        </motion.button>
      </div>

      {/* Floating Interactive Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.94 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-22 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[410px] h-[580px] max-h-[84vh] bg-[#FCFAF6] border border-[#E5DFD3] rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden font-sans"
          >
            {/* Chatbot Header */}
            <div className="bg-[#0F172A] text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#1B64F2] to-blue-400 flex items-center justify-center text-white shadow-md">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0F172A]" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <span>WebDari Assistant</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Always Active • Direct Support</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleResetChat}
                  title="Reset conversation"
                  className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body / Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs bg-[#F5F2EB]/50">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-line shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#1B64F2] text-white rounded-tr-none font-medium'
                        : 'bg-[#FCFAF6] text-[#0F172A] border border-[#E5DFD3] rounded-tl-none font-normal'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-[#64748B] mt-1 px-1">{msg.time}</span>
                </motion.div>
              ))}

              {/* Bot Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-1.5 bg-[#FCFAF6] border border-[#E5DFD3] p-3 rounded-2xl rounded-tl-none w-16"
                >
                  <span className="w-2 h-2 rounded-full bg-[#1B64F2] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#1B64F2] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-[#1B64F2] animate-bounce [animation-delay:0.4s]" />
                </motion.div>
              )}

              {/* Inline Callback 3-Field Request Form */}
              {leadStage === 'form' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="p-4 rounded-2xl bg-[#FCFAF6] border-2 border-[#1B64F2]/30 shadow-md space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#1B64F2]/10 text-[#1B64F2] flex items-center justify-center font-bold">
                        <Phone className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#0F172A]">Request a Free Callback</h4>
                        <p className="text-[10px] text-[#64748B]">Fill in your details below</p>
                      </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => setLeadStage('browsing')}
                      className="text-[10px] text-slate-400 hover:text-slate-600 font-semibold px-2 py-0.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <form onSubmit={handleLeadFormSubmit} className="space-y-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-[#475569] mb-1">
                        1. Your Name & Business <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className={`w-3.5 h-3.5 absolute left-3 top-2.5 ${fieldErrors.name && touched.name ? 'text-red-500' : 'text-slate-400'}`} />
                        <input
                          type="text"
                          required
                          value={leadData.name}
                          onChange={handleNameChange}
                          onBlur={() => handleBlur('name')}
                          placeholder="e.g. Rahul Sharma / Acme Dental"
                          className={`w-full pl-8.5 pr-3 py-2 bg-white border rounded-xl text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-all font-medium ${
                            fieldErrors.name && touched.name
                              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                              : 'border-[#E5DFD3] focus:border-[#1B64F2] focus:ring-2 focus:ring-[#1B64F2]/10'
                          }`}
                        />
                      </div>
                      {fieldErrors.name && touched.name && (
                        <p className="text-[10px] text-red-500 mt-1 font-semibold pl-1">{fieldErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#475569] mb-1">
                        2. Mobile / WhatsApp Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className={`w-3.5 h-3.5 absolute left-3 top-2.5 ${fieldErrors.phone && touched.phone ? 'text-red-500' : 'text-slate-400'}`} />
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={leadData.phone}
                          onChange={handlePhoneChange}
                          onBlur={() => handleBlur('phone')}
                          placeholder="e.g. 9876543210 (10 digits)"
                          className={`w-full pl-8.5 pr-3 py-2 bg-white border rounded-xl text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-all font-medium ${
                            fieldErrors.phone && touched.phone
                              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                              : 'border-[#E5DFD3] focus:border-[#1B64F2] focus:ring-2 focus:ring-[#1B64F2]/10'
                          }`}
                        />
                      </div>
                      {fieldErrors.phone && touched.phone && (
                        <p className="text-[10px] text-red-500 mt-1 font-semibold pl-1">{fieldErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#475569] mb-1 flex items-center justify-between">
                        <span>3. What do you need help with?</span>
                        <span className="text-[9px] text-slate-400">{leadData.notes.length}/300</span>
                      </label>
                      <div className="relative">
                        <MessageSquare className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                        <textarea
                          rows={2}
                          maxLength={300}
                          value={leadData.notes}
                          onChange={(e) => setLeadData((prev) => ({ ...prev, notes: e.target.value }))}
                          placeholder="e.g. Custom website, UGC ads, Socials..."
                          className="w-full pl-8.5 pr-3 py-2 bg-white border border-[#E5DFD3] rounded-xl text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1B64F2] focus:ring-2 focus:ring-[#1B64F2]/10 transition-all font-medium resize-none"
                        />
                      </div>
                    </div>

                    {formError && !fieldErrors.name && !fieldErrors.phone && (
                      <p className="text-[10px] text-red-600 font-semibold px-1">{formError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#1B64F2] hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending to WebDari Team...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit & Request Callback</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}

              {/* Sleek Minimalist Suggestion Bar (Collapsible to keep chat clean) */}
              {leadStage === 'browsing' && !isTyping && (
                <div className="pt-2 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => setShowFaqs(!showFaqs)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                        showFaqs 
                          ? 'bg-[#1B64F2] text-white border-[#1B64F2] shadow-xs' 
                          : 'bg-[#FCFAF6] text-[#0F172A] border-[#E5DFD3] hover:border-[#1B64F2] hover:text-[#1B64F2]'
                      }`}
                    >
                      <Sparkles className="w-3 h-3 text-[#1B64F2]" />
                      <span>{showFaqs ? "Hide Suggestions" : "💡 Suggested Questions"}</span>
                    </button>

                    <button
                      onClick={() => handleStartLeadCapture('Free Strategy Call')}
                      className="px-3 py-1.5 rounded-full bg-[#E8F0FE] hover:bg-[#1B64F2] text-[#1B64F2] hover:text-white border border-[#1B64F2]/30 text-[11px] font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Phone className="w-3 h-3" />
                      <span>📞 Request Callback</span>
                    </button>
                  </div>

                  {/* Expanded FAQs only when toggled */}
                  <AnimatePresence>
                    {showFaqs && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col gap-1.5 pt-1 overflow-hidden"
                      >
                        {PREMADE_FAQS.map((faq) => (
                          <button
                            key={faq.id}
                            onClick={() => {
                              handleSelectFaq(faq);
                              setShowFaqs(false);
                            }}
                            className="text-left px-3 py-2 rounded-xl bg-[#FCFAF6] border border-[#E5DFD3] text-[#0F172A] text-[11px] font-medium hover:border-[#1B64F2] hover:bg-[#E8F0FE] hover:text-[#1B64F2] transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
                          >
                            <span>{faq.question}</span>
                            <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-[#1B64F2] group-hover:translate-x-0.5 transition-all shrink-0" />
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Completed Success Card */}
              {leadStage === 'submitted' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-3 shadow-sm"
                >
                  <div className="flex items-center gap-2 font-bold text-emerald-800 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Conversation Sent to WebDari Team!</span>
                  </div>
                  <p className="text-[11px] text-emerald-700 leading-relaxed">
                    Our founder and strategy lead have received your details and will get in touch shortly.
                  </p>
                  
                  {/* Direct WhatsApp Instant Action */}
                  <a
                    href={`https://wa.me/918377866258?text=Hi%20WebDari%2C%20I%20just%20used%20your%20chatbot%20and%20would%20like%20to%20connect%20regarding%20my%20business%20inquiry.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3.5 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Chat on WhatsApp Directly</span>
                  </a>
                </motion.div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* Input Bar */}
            {leadStage !== 'submitted' && (
              <form 
                onSubmit={handleCustomSubmit}
                className="p-3 bg-[#FCFAF6] border-t border-[#E5DFD3] flex items-center gap-2"
              >
                <input
                  type="text"
                  maxLength={300}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={
                    leadStage === 'form'
                      ? "Or type any custom question..."
                      : "Ask a question or type here..."
                  }
                  className="flex-1 bg-[#F5F2EB] border border-[#E5DFD3] rounded-xl px-3.5 py-2.5 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1B64F2] focus:bg-white transition-all font-medium"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim() || isTyping}
                  className="w-9 h-9 rounded-xl bg-[#1B64F2] disabled:opacity-40 text-white flex items-center justify-center transition-all hover:bg-blue-600 shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
