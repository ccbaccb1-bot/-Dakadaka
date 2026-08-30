/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Map, 
  ShieldCheck, 
  Palette, 
  FileText, 
  Users, 
  Target, 
  Info, 
  ChevronRight, 
  ChevronLeft,
  Star,
  CheckCircle2,
  AlertCircle,
  Award,
  Zap,
  History,
  Globe,
  Layout,
  Mail,
  Phone,
  ArrowRight,
  Languages,
  ChevronDown,
  ShoppingBag,
  Filter,
  Tag
} from 'lucide-react';
import { FieldSquare, FieldRectangle } from './components/FieldGeometry';
import { translations, LANGUAGES, Language } from './translations';

const SECTIONS = [
  { id: 'hero', title: 'الرئيسية', icon: Info },
  { id: 'definition', title: 'الأصالة والابتكار', icon: History },
  { id: 'geometry', title: 'الهندسة المعمارية', icon: Layout },
  { id: 'rules', title: 'ميثاق اللعب', icon: ShieldCheck },
  { id: 'identity', title: 'الهوية البصرية', icon: Palette },
  { id: 'store', title: 'متجر القمصان', icon: ShoppingBag },
  { id: 'evaluation', title: 'التقييم الفني', icon: Award },
  { id: 'request', title: 'الاعتماد الرسمي', icon: FileText },
];

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [currentLang, setCurrentLang] = useState<Language>('ar');
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const t = translations[currentLang];
  const langConfig = LANGUAGES.find(l => l.code === currentLang);

  const nextSection = () => setActiveSection((prev) => (prev + 1) % SECTIONS.length);
  const prevSection = () => setActiveSection((prev) => (prev - 1 + SECTIONS.length) % SECTIONS.length);

  return (
    <div 
      className="min-h-screen zellige-pattern flex flex-col font-sans selection:bg-massa-gold/30 overflow-x-hidden"
      dir={langConfig?.dir || 'rtl'}
    >
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-massa-green/95 backdrop-blur-md text-white border-b border-massa-gold/20 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg transform -rotate-6 overflow-hidden border border-massa-gold/20">
              <img src="/input_file_0.png" alt="Association Logo" className="w-full h-full object-contain p-1" />
            </div>
            <div className={currentLang === 'ar' ? 'arabic-text' : ''}>
              <h1 className="text-2xl font-black tracking-tighter leading-none">{t.title} <span className="text-massa-gold">{currentLang === 'ar' ? 'ماسة' : ''}</span></h1>
              <p className="text-[10px] uppercase tracking-widest opacity-60">{t.innovation || 'Moroccan Innovative Sport'}</p>
            </div>
          </div>
          
          <nav className="hidden lg:flex items-center gap-2">
            {SECTIONS.map((section, idx) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(idx)}
                className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${currentLang === 'ar' ? 'arabic-text' : ''} ${
                  activeSection === idx 
                    ? 'bg-massa-gold text-massa-green shadow-inner scale-105' 
                    : 'hover:bg-white/10 text-white/80'
                }`}
              >
                {t.sections[section.id] || section.title}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block text-left">
              <p className="text-[10px] font-bold opacity-50 uppercase">Project Status</p>
              <p className="text-xs font-bold text-massa-gold italic">{t.status || 'Ready for World Cup 2030'}</p>
            </div>
            
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-xl transition-all border border-white/10"
              >
                <Languages size={18} className="text-massa-gold" />
                <span className="text-xs font-bold uppercase">{currentLang}</span>
                <ChevronDown size={14} className={`transition-transform ${showLangDropdown ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showLangDropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full mt-2 right-0 bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 z-[100] min-w-[160px]"
                  >
                    <div className="p-2 grid grid-cols-1 gap-1">
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setCurrentLang(lang.code);
                            setShowLangDropdown(false);
                          }}
                          className={`flex items-center justify-between px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                            currentLang === lang.code 
                              ? 'bg-massa-green text-white' 
                              : 'hover:bg-slate-100 text-slate-600'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{lang.flag}</span>
                            <span>{lang.name}</span>
                          </div>
                          {currentLang === lang.code && <CheckCircle2 size={14} />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-10 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -10 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="w-full"
          >
            {activeSection === 0 && <HeroSection />}
            {activeSection === 1 && <DefinitionSection />}
            {activeSection === 2 && <GeometrySection />}
            {activeSection === 3 && <RulesSection />}
            {activeSection === 4 && <IdentitySection />}
            {activeSection === 5 && <StoreSection currentLang={currentLang} />}
            {activeSection === 6 && <EvaluationSection />}
            {activeSection === 7 && <RequestSection />}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 z-40">
          <button 
            onClick={prevSection}
            className="w-14 h-14 bg-white shadow-2xl rounded-2xl flex items-center justify-center hover:bg-massa-gold hover:text-white transition-all border border-slate-200 group"
          >
            <ChevronLeft className="w-7 h-7 text-massa-green group-hover:text-white" />
          </button>
          <div className="px-8 py-4 bg-massa-green text-white rounded-2xl shadow-2xl font-black text-xl border-b-4 border-massa-gold min-w-[140px] text-center flex items-center justify-center gap-4">
            <span className="text-massa-gold">{activeSection + 1}</span>
            <div className="w-px h-6 bg-white/20" />
            <span className="opacity-50">{SECTIONS.length}</span>
          </div>
          <button 
            onClick={nextSection}
            className="w-14 h-14 bg-white shadow-2xl rounded-2xl flex items-center justify-center hover:bg-massa-gold hover:text-white transition-all border border-slate-200 group"
          >
            <ChevronRight className="w-7 h-7 text-massa-green group-hover:text-white" />
          </button>
        </div>
      </main>

      {/* Moroccan Footer */}
      <footer className="bg-massa-green text-white/60 py-16 px-6 border-t border-massa-gold/20 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="arabic-text space-y-4">
            <h3 className="text-white text-2xl font-bold">جمعية فنون الإنسان</h3>
            <p className="text-sm leading-relaxed">من قلب بنسليمان، نبتكر للمستقبل بروح الأصالة المغربية. مشروع "ماسة" هو ثمرة شغف بالرياضة والهوية الوطنية.</p>
          </div>
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="w-24 h-24 border-4 border-massa-gold/30 rounded-full flex items-center justify-center relative bg-white/5 overflow-hidden">
              <img src="/input_file_0.png" alt="Logo" className="w-16 h-16 object-contain" />
              <div className="absolute inset-0 border-2 border-massa-gold rounded-full animate-ping opacity-20" />
            </div>
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] font-bold text-massa-gold">Authentic Moroccan Innovation</p>
              <p className="text-[10px] opacity-40 mt-2">© 2026 Massa Sport. All Rights Reserved.</p>
            </div>
          </div>
          <div className="arabic-text space-y-4 text-right">
            <h3 className="text-white text-2xl font-bold">رؤية 2030</h3>
            <p className="text-sm leading-relaxed">نطمح لأن تكون "ماسة" الرياضة المغربية التي تشرق في سماء الملاعب العالمية، تزامناً مع احتضان المملكة لكأس العالم.</p>
            <div className="flex flex-col gap-2 pt-4 items-end">
              <div className="flex items-center gap-2 text-massa-gold">
                <Mail size={14} />
                <span className="text-xs font-mono">info.aahed@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-massa-gold" dir="ltr">
                <Phone size={14} />
                <span className="text-xs font-mono">+212 7 22 70 30 33</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[75vh]">
      <div className="arabic-text space-y-10">
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="h-1 w-12 bg-massa-gold rounded-full" />
            <span className="text-massa-gold font-black tracking-widest uppercase text-sm">Moroccan Heritage & Innovation</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-massa-green leading-[0.9] tracking-tighter">
            لعبة <br />
            <span className="text-massa-gold drop-shadow-2xl">ماسة</span>
          </h1>
          <div className="bg-massa-green text-white px-8 py-4 inline-block rounded-2xl shadow-2xl transform skew-x-[-12deg] border border-massa-gold/20">
            <p className="text-3xl font-black italic skew-x-[12deg]">"دقة دقة… لمسة واحدة"</p>
          </div>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl leading-relaxed text-slate-700 font-medium max-w-2xl border-r-4 border-massa-gold pr-6"
        >
          من أزقة المدن العتيقة بعبقها التاريخي إلى الملاعب العالمية الحديثة. ابتكار مغربي يمزج بين مهارة "الدرب" وقوانين الاحتراف الدولية.
        </motion.p>

        <div className="flex flex-wrap gap-6 pt-6">
          <div className="glass-card p-6 rounded-3xl flex items-center gap-4 border-r-4 border-massa-blue shadow-lg">
            <Users className="text-massa-blue w-10 h-10" />
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">النمط</p>
              <p className="text-xl font-black text-massa-green">فردي وجماعي</p>
            </div>
          </div>
          <div className="glass-card p-6 rounded-3xl flex items-center gap-4 border-r-4 border-massa-gold shadow-lg">
            <Zap className="text-massa-gold w-10 h-10" />
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">القانون</p>
              <p className="text-xl font-black text-massa-green">لمسة واحدة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative group">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, rotate: 2 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          className="relative z-10 rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(6,78,59,0.4)] border-[12px] border-white"
        >
          <img 
            src="https://images.unsplash.com/photo-1543326127-ec63a8904f46?q=80&w=1200&auto=format&fit=crop" 
            alt="Traditional Moroccan Streets and Football Spirit" 
            className="w-full h-[700px] object-cover transition-transform duration-1000 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-massa-green via-transparent to-transparent opacity-70" />
          <div className="absolute bottom-12 right-12 left-12 arabic-text text-white">
            <div className="flex items-center gap-2 mb-2">
              <Star size={16} className="text-massa-gold fill-massa-gold" />
              <p className="text-massa-gold font-black text-sm uppercase tracking-widest">Inspiration</p>
            </div>
            <h3 className="text-5xl font-black leading-tight drop-shadow-lg">روح "الدرب" في قالب احترافي</h3>
          </div>
        </motion.div>
        {/* Glow Effects */}
        <div className="absolute -top-12 -right-12 w-80 h-80 bg-massa-gold/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-massa-blue/20 rounded-full blur-[120px] -z-10" />
      </div>
    </div>
  );
}

function DefinitionSection() {
  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div className="arabic-text space-y-2">
          <h2 className="text-6xl font-black text-massa-green">الأصالة والمعاصرة</h2>
          <p className="text-2xl text-slate-500">مزيج فريد يجسد عبق التاريخ في قالب رياضي حديث</p>
        </div>
        <div className="h-1 flex-1 bg-slate-200 rounded-full mb-4 hidden md:block" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { title: 'عبق التاريخ', desc: 'مستوحاة من مهارات "الكرة" في دروب المدينة العتيقة، حيث ولدت الموهبة المغربية الفطرية.', icon: History, img: 'rabat-medina-play' },
          { title: 'هندسة المستقبل', desc: 'إعادة صياغة اللعبة بقوانين رياضية دقيقة تناسب المنافسات الدولية والاحترافية الحديثة.', icon: Layout, img: 'casablanca-modern-stadium' },
          { title: 'فخر الانتماء', desc: 'هوية بصرية مستوحاة من الزليج، تعكس فخامة الموروث الوطني المغربي.', icon: Palette, img: 'zellige-moroccan-art' },
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -15, scale: 1.02 }}
            className="glass-card overflow-hidden rounded-[3rem] shadow-2xl group border-b-8 border-massa-gold/30"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?q=80&w=800&auto=format&fit=crop" 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-massa-green/30 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            <div className="p-10 space-y-6 arabic-text relative">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center mx-auto -mt-20 relative z-10 border-4 border-massa-gold">
                <item.icon className="text-massa-green w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black text-massa-green text-center">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed text-center text-lg font-medium">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="massa-gradient rounded-[4rem] p-16 text-white overflow-hidden relative shadow-3xl">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="arabic-text space-y-8">
            <h3 className="text-5xl font-black leading-tight underline decoration-massa-gold underline-offset-8">لماذا "ماسة" هي مستقبل الرياضة المغربية؟</h3>
            <div className="space-y-6">
              {[
                "تعزيز الهوية الوطنية من خلال رياضة مبتكرة نابعة من تراثنا.",
                "سهولة الممارسة في مختلف الفضاءات: الأزقة، الساحات، والملاعب.",
                "تطوير المهارات الفنية الفائقة بفضل قانون اللمسة الواحدة الصارم.",
                "منتج رياضي وثقافي مغربي خالص جاهز للانتشار العالمي."
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-massa-gold rounded-xl flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform shadow-lg">
                    <CheckCircle2 size={24} className="text-massa-green font-bold" />
                  </div>
                  <span className="text-2xl font-bold opacity-95">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700 border-[10px] border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?q=80&w=800&auto=format&fit=crop" 
                alt="Moroccan Kids Playing on Sidewalk" 
                className="w-full h-full object-cover grayscale-0 group-hover:contrast-125 transition-all"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-massa-green/10" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-massa-gold text-massa-green p-8 rounded-3xl shadow-2xl font-black text-3xl arabic-text transform -rotate-2">
              ابتكار مغربي 100%
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]" />
      </div>
    </div>
  );
}

function GeometrySection() {
  return (
    <div className="space-y-20">
      <div className="text-center space-y-6">
        <h2 className="text-6xl font-black text-massa-green arabic-text">الهندسة المعمارية للملاعب</h2>
        <div className="w-40 h-2 bg-massa-gold mx-auto rounded-full" />
        <p className="text-2xl text-slate-500 arabic-text max-w-3xl mx-auto italic">تصاميم هندسية دقيقة تخدم فلسفة اللعب السريع والذكاء التكتيكي الفائق</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="space-y-8">
          <div className="glass-card p-10 rounded-[3.5rem] shadow-2xl border-t-[12px] border-massa-green relative overflow-hidden group">
            <h3 className="text-2xl font-black text-massa-green mb-8 arabic-text text-center relative z-10">الملعب المربع (2 ضد 2)</h3>
            <div className="blueprint-grid p-6 rounded-3xl border-2 border-massa-green/20 relative z-10">
              <FieldSquare />
            </div>
            <div className="mt-8 rounded-2xl overflow-hidden h-44 shadow-lg border-2 border-white">
              <img src="https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="Ground" referrerPolicy="no-referrer" />
            </div>
            <p className="mt-8 arabic-text text-slate-600 leading-relaxed text-center font-bold text-lg relative z-10">
              تصميم ثوري بـ 4 مرامي، يفرض رؤية 360 درجة. ذروة المهارة الفطرية والذكاء الفراغي.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="glass-card p-10 rounded-[3.5rem] shadow-2xl border-t-[12px] border-massa-blue relative overflow-hidden group">
            <h3 className="text-2xl font-black text-massa-green mb-8 arabic-text text-center relative z-10">الملعب الجماعي (Pro)</h3>
            <div className="blueprint-grid p-6 rounded-3xl border-2 border-massa-blue/20 relative z-10">
              <FieldRectangle label="Elite Arena" />
            </div>
            <div className="mt-8 rounded-2xl overflow-hidden h-44 shadow-lg border-2 border-white">
              <img src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="Floor" referrerPolicy="no-referrer" />
            </div>
            <p className="mt-8 arabic-text text-slate-600 leading-relaxed text-center font-bold text-lg relative z-10">
              مساحة احترافية تدمج بين سرعة كرة الصالات والتقنيات التكتيكية المتقدمة للفرق.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="glass-card p-10 rounded-[3.5rem] shadow-2xl border-t-[12px] border-massa-gold relative overflow-hidden group">
            <h3 className="text-2xl font-black text-massa-green mb-8 arabic-text text-center relative z-10">ملعب التحدي الفردي (Duel)</h3>
            <div className="blueprint-grid p-6 rounded-3xl border-2 border-massa-gold/20 relative z-10">
              <FieldRectangle ratio="8/4" label="Gladiator Zone" />
            </div>
            <div className="mt-8 rounded-2xl overflow-hidden h-44 shadow-lg border-2 border-white">
              <img src="https://images.unsplash.com/photo-1510567198184-c7407e692216?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="Duel Ground" referrerPolicy="no-referrer" />
            </div>
            <p className="mt-8 arabic-text text-slate-600 leading-relaxed text-center font-bold text-lg relative z-10">
              مساحة 8/4 م للتحدي المباشر. حيث تبرز المهارة الخام والسرعة في تحويل اللمسة إلى هدف.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RulesSection() {
  return (
    <div className="space-y-20">
      <div className="text-center space-y-6">
        <h2 className="text-6xl font-black text-massa-green arabic-text">ميثاق وقوانين اللعب</h2>
        <div className="w-40 h-2 bg-massa-gold mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white p-14 rounded-[4rem] shadow-3xl border-r-[15px] border-massa-gold arabic-text relative overflow-hidden"
        >
          <div className="relative z-10 space-y-10">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-massa-gold rounded-2xl flex items-center justify-center shadow-2xl">
                <Zap className="text-massa-green w-12 h-12" />
              </div>
              <h3 className="text-5xl font-black text-massa-green">قاعدة اللمسة الواحدة</h3>
            </div>
            <p className="text-3xl text-slate-700 leading-relaxed font-bold">
              الجوهر الفني لـ "ماسة". يُمنع لمس الكرة أكثر من مرة. هذا المبدأ يحول المباراة إلى إيقاع متسارع من التمريرات الدقيقة والإبداع التلقائي.
            </p>
            <div className="p-8 bg-massa-green/5 rounded-[2rem] border border-massa-green/10 shadow-inner">
              <h4 className="text-xl font-black text-massa-green mb-3 flex items-center gap-3">
                <AlertCircle size={24} className="text-massa-gold" />
                مخالفة القانون:
              </h4>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">توقف اللعب فوراً، ومنح الخصم ركلة حرة من زاوية مرماه باتجاه المرمى المقابل لتعزيز روح المبادرة الهجومية.</p>
            </div>
          </div>
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-massa-gold/5 rounded-full blur-[120px]" />
        </motion.div>

        <div className="space-y-10">
          <div className="glass-card p-12 rounded-[4rem] shadow-3xl arabic-text border-r-[15px] border-massa-blue">
            <h3 className="text-4xl font-black text-massa-green mb-10 flex items-center gap-5">
              <ShieldCheck className="text-massa-blue w-12 h-12" />
              تجهيزات التميز
            </h3>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div className="rounded-3xl overflow-hidden h-40 shadow-2xl border-4 border-white group">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Boots" referrerPolicy="no-referrer" />
              </div>
              <div className="rounded-3xl overflow-hidden h-40 shadow-2xl border-4 border-white group">
                <img src="https://images.unsplash.com/photo-1614632537423-1e6c2e7a0aab?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Ball" referrerPolicy="no-referrer" />
              </div>
            </div>
            <ul className="space-y-6 text-2xl text-slate-700 font-black">
              <li className="flex items-center gap-5">
                <div className="w-4 h-4 bg-massa-blue rounded-full shadow-lg" />
                <span>واقي الأرجل: إلزامية السلامة والاحتراف.</span>
              </li>
              <li className="flex items-center gap-5">
                <div className="w-4 h-4 bg-massa-blue rounded-full shadow-lg" />
                <span>الأحذية: أحذية مسطحة (بدون مسامير) لإتقان اللعب على الأرصفة.</span>
              </li>
              <li className="flex items-center gap-5">
                <div className="w-4 h-4 bg-massa-blue rounded-full shadow-lg" />
                <span>الكرة: مواصفات ارتداد خاصة بـ "ماسة" للأسطح الصلبة.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-[5rem] p-16 md:p-24 text-white arabic-text shadow-4xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 z-0">
          <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1920&auto=format&fit=crop" className="w-full h-full object-cover contrast-125" alt="Night match" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10">
          <h3 className="text-6xl font-black mb-20 text-center tracking-tight">ميثاق الأخلاق والروح الرياضية</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { color: 'bg-emerald-500', title: 'البطاقة الخضراء', desc: 'دقيقة صمت فني (خطأين متتاليين).', icon: Star },
              { color: 'bg-yellow-400', title: 'البطاقة الصفراء', desc: '5 دقائق تأمل (تجاوز لفظي أو فني).', icon: AlertCircle },
              { color: 'bg-red-500', title: 'البطاقة الحمراء', desc: 'طرد نهائي للجولة + ركلة جزاء حاسمة.', icon: ShieldCheck },
              { color: 'bg-massa-gold', title: 'اللاعب الجوكر', desc: 'عنصر المفاجأة التكتيكي وسر القوة.', icon: Zap },
            ].map((card, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -15, scale: 1.05 }}
                className="bg-white/5 backdrop-blur-2xl p-10 rounded-[3.5rem] border border-white/10 text-center space-y-8 group hover:bg-white/10 transition-all shadow-2xl"
              >
                <div className={`w-20 h-32 ${card.color} mx-auto rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.2)] transform group-hover:rotate-12 transition-transform duration-500`} />
                <div className="space-y-4">
                  <h4 className="font-black text-3xl">{card.title}</h4>
                  <p className="text-lg text-slate-300 leading-relaxed font-bold">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function IdentitySection() {
  return (
    <div className="space-y-20">
      <div className="text-center space-y-6">
        <h2 className="text-6xl font-black text-massa-green arabic-text">الهوية البصرية: بصمة الانتماء</h2>
        <div className="w-40 h-2 bg-massa-gold mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="bg-white p-20 rounded-[5rem] shadow-3xl border border-slate-100 flex flex-col items-center justify-center text-center space-y-12 relative overflow-hidden group">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="zellige-pattern w-full h-full scale-125" />
          </div>
          
          <div className="space-y-6 relative z-10">
            <motion.h3 
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="text-8xl font-black text-massa-green arabic-text tracking-tighter drop-shadow-sm"
            >
              دقة دقة
            </motion.h3>
            <div className="flex items-center gap-8">
              <div className="h-1.5 bg-massa-gold flex-1 rounded-full shadow-sm" />
              <div className="w-10 h-10 bg-massa-gold rotate-45 shadow-2xl flex items-center justify-center">
                 <div className="w-4 h-4 bg-massa-green rounded-sm" />
              </div>
              <div className="h-1.5 bg-massa-gold flex-1 rounded-full shadow-sm" />
            </div>
            <h4 className="text-6xl font-black text-massa-blue uppercase tracking-[0.25em]">MASSA</h4>
          </div>
          <p className="text-3xl text-slate-400 italic font-bold relative z-10">"ابتكار مغربي يحلق نحو العالمية"</p>
          
          <div className="grid grid-cols-4 gap-8 w-full max-w-lg relative z-10">
            {['#064e3b', '#d4af37', '#002366', '#ffffff'].map((color, i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-square rounded-[2rem] shadow-2xl border-[6px] border-white transform hover:rotate-6 transition-transform" style={{ backgroundColor: color }} />
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none">{color}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-12 arabic-text">
          <div className="glass-card p-12 rounded-[4rem] shadow-3xl border-r-[15px] border-massa-green">
            <h4 className="text-3xl font-black text-massa-green mb-10 text-right">فلسفة التصميم والمواد</h4>
            <div className="grid grid-cols-2 gap-10 mb-12">
              <div className="rounded-[3rem] overflow-hidden h-60 shadow-3xl border-6 border-white transform -rotate-3">
                <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Jersey Design" referrerPolicy="no-referrer" />
              </div>
              <div className="rounded-[3rem] overflow-hidden h-60 shadow-3xl border-6 border-white transform rotate-3">
                <img src="https://images.unsplash.com/photo-1553531384-411a247caf73?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover" alt="Embroidery" referrerPolicy="no-referrer" />
              </div>
            </div>
            <ul className="space-y-6 text-xl text-slate-600 font-bold leading-relaxed">
              <li className="flex items-center gap-5">
                <CheckCircle2 className="text-massa-green w-8 h-8 shrink-0 shadow-sm" />
                <span>الأطقم: نسيج يجمع بين التكنولوجيا وزخارف الزليج.</span>
              </li>
              <li className="flex items-center gap-5">
                <CheckCircle2 className="text-massa-green w-8 h-8 shrink-0 shadow-sm" />
                <span>الخطوط: ثنائية اللغة تجمع بين أصالة الخط وزخم الحداثة.</span>
              </li>
              <li className="flex items-center gap-5">
                <CheckCircle2 className="text-massa-green w-8 h-8 shrink-0 shadow-sm" />
                <span>الجوائز: تصاميم هندسية مغربية بلمسة ذهبية ملكية.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function StoreSection({ currentLang }: { currentLang: Language }) {
  const t = translations[currentLang].jerseyStore;
  const [selectedCategory, setSelectedCategory] = useState<'regions' | 'provinces' | 'cities' | 'clubs'>('regions');

  const categories = [
    { id: 'regions', name: t.categories.regions, icon: Map },
    { id: 'provinces', name: t.categories.provinces, icon: ShieldCheck },
    { id: 'cities', name: t.categories.cities, icon: Layout },
    { id: 'clubs', name: t.categories.clubs, icon: Trophy },
  ];

  const getItems = () => {
    switch (selectedCategory) {
      case 'regions': return t.regions;
      case 'clubs': return t.clubs;
      case 'cities': return t.cities;
      case 'provinces': return t.regions.slice(0, 8); // Mocking some provinces from regions
      default: return [];
    }
  };

  return (
    <div className="space-y-16">
      <div className="text-center space-y-6">
        <h2 className="text-6xl font-black text-massa-green arabic-text">{t.title}</h2>
        <div className="w-40 h-2 bg-massa-gold mx-auto rounded-full" />
        <p className="text-2xl text-slate-500 arabic-text italic">{t.subtitle}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id as any)}
            className={`px-8 py-4 rounded-2xl font-black text-xl flex items-center gap-3 transition-all arabic-text ${
              selectedCategory === cat.id 
                ? 'bg-massa-green text-white shadow-2xl scale-105' 
                : 'bg-white text-slate-600 hover:bg-slate-50 shadow-md border border-slate-100'
            }`}
          >
            <cat.icon size={24} />
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <AnimatePresence mode="popLayout">
          {getItems().map((item: string, idx: number) => (
            <motion.div
              layout
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="glass-card p-4 rounded-[3rem] shadow-2xl group border border-slate-100"
            >
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6 relative border-4 border-white shadow-lg">
                <img 
                  src={`https://picsum.photos/seed/jersey-morocco-${item}-${selectedCategory}/600/800`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  alt={item}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-massa-green/10 group-hover:opacity-0 transition-opacity" />
                <div className="absolute top-6 right-6 flex flex-col gap-2">
                  <div className="bg-massa-gold text-massa-green px-4 py-2 rounded-xl font-black text-sm shadow-xl flex items-center gap-2">
                    <Tag size={14} />
                    <span>جديد</span>
                  </div>
                  <div className="bg-white/90 backdrop-blur-md text-massa-blue px-3 py-1.5 rounded-lg font-bold text-xs shadow-lg self-end">
                    أصلي 100%
                  </div>
                </div>
              </div>
              <div className="px-4 pb-6 space-y-4 arabic-text text-center">
                <div className="flex flex-col items-center gap-1">
                  <h4 className="text-2xl font-black text-massa-green">{item}</h4>
                  <span className="text-massa-gold font-bold text-lg">249 درهم</span>
                </div>
                <p className="text-sm text-slate-500 font-bold leading-relaxed line-clamp-2 italic">
                  {t.itemDetails}
                </p>
                <button className="w-full bg-massa-blue text-white py-4 rounded-2xl font-black text-xl shadow-xl hover:scale-105 hover:bg-massa-green transition-all flex items-center justify-center gap-3">
                  <ShoppingBag size={20} />
                  <span>أضف للسلة</span>
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="bg-massa-green p-12 rounded-[4rem] text-white overflow-hidden relative shadow-3xl">
        <div className="absolute inset-0 opacity-10">
          <div className="zellige-pattern w-full h-full" />
        </div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="arabic-text space-y-6">
            <h3 className="text-4xl font-black">خدمة التخصيص الكامل</h3>
            <p className="text-xl opacity-80 leading-relaxed font-medium">
              هل ترغب في قميص يحمل اسمك ورقمك المفضل مع شعار مدينتك أو إقليمك؟ نحن نوفر خدمة التخصيص الاحترافي لجميع قمصان "ماسة".
            </p>
            <div className="flex gap-4">
               <div className="bg-massa-gold text-massa-green px-8 py-4 rounded-2xl font-black text-2xl shadow-2xl cursor-pointer">اطلب قميصك المخصص</div>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-80 bg-white/10 rounded-[3rem] backdrop-blur-xl border border-white/20 flex flex-col items-center justify-center space-y-4">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl">
                 <img src="/input_file_0.png" alt="Logo" className="w-20 h-20 object-contain" />
              </div>
              <p className="text-xl font-black tracking-widest text-massa-gold uppercase">Custom Fit</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EvaluationSection() {
  const metrics = [
    { label: 'الأصالة والهوية المغربية الخالصة', score: 100, note: 'تجسيد عميق للموروث الشعبي للأحياء' },
    { label: 'الابتكار التقني وقواعد اللعب', score: 95, note: 'طفرة في مهارات اللمسة السريعة' },
    { label: 'سهولة الانتشار والتطبيق اللوجستي', score: 90, note: 'مرونة تامة في مختلف الأرضيات' },
    { label: 'المرونة التكتيكية والشمولية', score: 100, note: 'أنماط تناسب جميع الفئات العمرية' },
    { label: 'القوة التسويقية والتمثيل الدولي', score: 85, note: 'علامة رياضية مغربية تنافس عالمياً' },
  ];

  return (
    <div className="space-y-20">
      <div className="text-center space-y-6">
        <h2 className="text-6xl font-black text-massa-green arabic-text">التقييم الفني والاحترافي</h2>
        <div className="w-40 h-2 bg-massa-gold mx-auto rounded-full" />
      </div>

      <div className="bg-white p-16 md:p-24 rounded-[5rem] shadow-4xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.04] pointer-events-none z-0">
          <div className="zellige-pattern w-full h-full scale-150" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
          <div className="space-y-12 arabic-text">
            {metrics.map((m, idx) => (
              <div key={idx} className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-2xl font-black text-slate-700">{m.label}</span>
                  <span className="text-3xl font-black text-massa-gold">{m.score}%</span>
                </div>
                <div className="h-6 bg-slate-100 rounded-full overflow-hidden shadow-inner border border-slate-200">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${m.score}%` }}
                    transition={{ duration: 2, delay: idx * 0.2, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-massa-green via-massa-gold to-massa-blue opacity-90 shadow-md"
                  />
                </div>
                <p className="text-base text-slate-400 font-bold italic pr-2">{m.note}</p>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col items-center justify-center space-y-12">
            <div className="relative group p-10">
              <div className="w-80 h-80 border-[15px] border-massa-gold/20 rounded-full flex flex-col items-center justify-center shadow-4xl bg-white relative z-10 overflow-hidden transform group-hover:scale-105 transition-transform duration-700">
                <img 
                  src="https://picsum.photos/seed/royal-moroccan-gold-trophy/800/800" 
                  className="absolute inset-0 w-full h-full object-cover opacity-15 grayscale-0 group-hover:contrast-150 transition-all duration-1000" 
                  alt="Quality Seal"
                  referrerPolicy="no-referrer"
                />
                <span className="text-9xl font-black text-massa-green relative z-10 tracking-tighter">A+</span>
                <span className="text-lg font-black text-massa-gold uppercase tracking-[0.4em] relative z-10">MASTERPIECE</span>
              </div>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-6 border-dashed border-massa-gold/30 rounded-full"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 border-2 border-dotted border-massa-blue/20 rounded-full"
              />
            </div>
            <div className="text-center arabic-text space-y-4">
              <h4 className="text-5xl font-black text-massa-green drop-shadow-sm">مشروع وطني "رائد"</h4>
              <p className="text-2xl text-slate-500 font-bold italic pr-2 underline decoration-massa-gold decoration-4 underline-offset-8">جاهزية استراتيجية لمونديال 2030</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RequestSection() {
  return (
    <div className="space-y-20 pb-10">
      <div className="text-center space-y-6">
        <h2 className="text-6xl font-black text-massa-green arabic-text">الاعتماد الرسمي للمشروع</h2>
        <div className="w-40 h-2 bg-massa-gold mx-auto rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto bg-white p-20 md:p-32 rounded-[6rem] shadow-4xl border-2 border-slate-100 arabic-text relative overflow-hidden">
        {/* Decorative Seal Background */}
        <div className="absolute -top-20 -left-20 w-80 h-80 opacity-[0.03] pointer-events-none transform rotate-12">
          <Trophy size={320} className="text-massa-green fill-massa-green" />
        </div>
        
        <div className="space-y-16 relative z-10">
          <div className="border-b-8 border-massa-gold/10 pb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
            <div className="space-y-4">
              <h3 className="text-5xl font-black text-massa-green mb-2 tracking-tight">جمعية فنون الإنسان للبيئة والتنمية</h3>
              <p className="text-2xl text-slate-400 font-black flex items-center gap-3">
                <Globe size={24} className="text-massa-gold" />
                بنسليمان - المملكة المغربية
              </p>
            </div>
            <div className="massa-gradient text-white px-12 py-8 rounded-[3rem] shadow-4xl transform hover:scale-105 transition-transform border-4 border-massa-gold/20">
              <p className="text-sm font-bold opacity-70 mb-2 uppercase tracking-widest text-center">صاحب الفكرة والمبادرة</p>
              <p className="text-4xl font-black text-massa-gold text-center">الفنان نبيل شعوب</p>
              <p className="text-center mt-2 opacity-80 font-bold">رئيس الجمعية ومبدع لعبة ماسة</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-10 group">
              <h4 className="text-3xl font-black text-massa-blue flex items-center gap-5 border-r-8 border-massa-gold pr-6">
                <Star className="w-8 h-8 fill-massa-blue" />
                الأهداف الاستراتيجية
              </h4>
              <ul className="space-y-8 text-2xl text-slate-600 font-bold leading-relaxed">
                <li className="flex items-start gap-6 hover:translate-x-[-10px] transition-transform">
                  <div className="w-4 h-4 bg-massa-gold rounded-full mt-4 shrink-0 shadow-lg" />
                  <span>الاعتراف الرسمي بـ "ماسة" كرياضة وطنية مبتكرة.</span>
                </li>
                <li className="flex items-start gap-6 hover:translate-x-[-10px] transition-transform">
                  <div className="w-4 h-4 bg-massa-gold rounded-full mt-4 shrink-0 shadow-lg" />
                  <span>تأسيس الجامعة الوطنية المغربية للعبة ماسة.</span>
                </li>
                <li className="flex items-start gap-6 hover:translate-x-[-10px] transition-transform">
                  <div className="w-4 h-4 bg-massa-gold rounded-full mt-4 shrink-0 shadow-lg" />
                  <span>إدماج اللعبة في برامج التربية البدنية المدرسية.</span>
                </li>
              </ul>
            </div>
            <div className="space-y-10 group">
              <h4 className="text-3xl font-black text-massa-blue flex items-center gap-5 border-r-8 border-massa-gold pr-6">
                <Target className="w-8 h-8" />
                خارطة الطريق 2030
              </h4>
              <ul className="space-y-8 text-2xl text-slate-600 font-bold leading-relaxed">
                <li className="flex items-start gap-6 hover:translate-x-[-10px] transition-transform">
                  <div className="w-4 h-4 bg-massa-gold rounded-full mt-4 shrink-0 shadow-lg" />
                  <span>إطلاق الدوري الوطني للمحترفين "دقة دقة".</span>
                </li>
                <li className="flex items-start gap-6 hover:translate-x-[-10px] transition-transform">
                  <div className="w-4 h-4 bg-massa-gold rounded-full mt-4 shrink-0 shadow-lg" />
                  <span>بناء ملاعب "ماسة" النموذجية في كبريات المدن.</span>
                </li>
                <li className="flex items-start gap-6 hover:translate-x-[-10px] transition-transform">
                  <div className="w-4 h-4 bg-massa-gold rounded-full mt-4 shrink-0 shadow-lg" />
                  <span>تسويق اللعبة عالمياً كمنتج رياضي مغربي رائد.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-16 rounded-[4rem] shadow-4xl relative overflow-hidden group border-4 border-massa-gold/30">
            <div className="relative z-10">
              <p className="text-3xl md:text-4xl font-black leading-relaxed text-center italic opacity-95">
                "إن 'ماسة' ليست مجرد لعبة، بل هي فلسفة رياضية تعكس ذكاء ومهارة الشباب المغربي، لتكون هديتنا المبتكرة للعالم في مونديال 2030."
              </p>
            </div>
            <div className="absolute inset-0 bg-massa-gold opacity-0 group-hover:opacity-10 transition-opacity duration-1000" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-2 bg-massa-gold opacity-30" />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-16 gap-12">
            <div className="text-center space-y-6">
              <div className="w-64 h-32 border-4 border-dashed border-slate-200 rounded-[2.5rem] flex items-center justify-center bg-slate-50/50 overflow-hidden px-4">
                <img src="/input_file_0.png" alt="Official Seal" className="w-full h-full object-contain opacity-80" />
              </div>
              <p className="text-sm font-black text-slate-400 uppercase tracking-[0.5em]">Official Authorization Seal</p>
            </div>
            <div className="text-right space-y-4">
              <p className="text-2xl text-slate-400 font-bold italic pr-2">حرر ببنسليمان، في قلب المملكة المغربية الشريفة</p>
              <div className="flex items-center justify-end gap-6">
                <div className="h-0.5 w-20 bg-massa-gold rounded-full" />
                <p className="text-5xl font-black text-massa-green">21 مارس 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
