/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  CheckCircle2, 
  Target, 
  Zap, 
  Shield, 
  Heart, 
  Mail, 
  Instagram, 
  Linkedin,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Layers,
  Search,
  MessageSquare,
  Globe
} from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = ({ onNavigate, currentPage }: { onNavigate: (page: string) => void, currentPage: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Início" },
    { id: "sobre", label: "Sobre" },
    { id: "servicos", label: "Serviços" },
    { id: "metodologia", label: "Método" }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled || currentPage !== "home" ? "bg-brand-beige/90 backdrop-blur-xl py-4 shadow-lg" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <button onClick={() => onNavigate("home")} className="flex items-center gap-3 group">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 bg-brand-deep rounded-full flex items-center justify-center shadow-inner"
            >
              <span className="text-brand-gold font-display font-black text-2xl">G</span>
            </motion.div>
            <div className="flex flex-col text-left">
              <span className={`font-display font-black text-xl leading-none uppercase tracking-wider transition-colors ${scrolled || currentPage !== "home" ? "text-brand-deep" : "text-brand-beige"}`}>Gratia Plena</span>
              <span className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-colors ${scrolled || currentPage !== "home" ? "text-brand-medium" : "text-brand-gold"}`}>Estratégia & Marketing</span>
            </div>
          </button>
          
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-bold uppercase tracking-widest transition-all hover:text-brand-gold relative group ${scrolled || currentPage !== "home" ? "text-brand-deep" : "text-brand-beige"} ${currentPage === item.id ? "text-brand-gold" : ""}`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand-gold transition-all ${currentPage === item.id ? "w-full" : "w-0 group-hover:w-full"}`}></span>
              </button>
            ))}
            <button onClick={() => onNavigate("contato")} className="px-7 py-3 bg-brand-gold text-brand-deep rounded-full text-sm font-black uppercase tracking-widest hover:bg-brand-beige hover:shadow-xl transition-all border-2 border-brand-gold">
              Fale Conosco
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={`p-2 transition-colors ${scrolled || currentPage !== "home" ? "text-brand-deep" : "text-brand-beige"}`}>
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-beige border-b border-brand-deep/10 overflow-hidden"
          >
            <div className="px-4 py-8 flex flex-col gap-6">
              {navItems.map((item) => (
                <button key={item.id} onClick={() => { onNavigate(item.id); setIsOpen(false); }} className={`text-2xl font-black uppercase tracking-tight text-left ${currentPage === item.id ? "text-brand-gold" : "text-brand-deep"}`}>{item.label}</button>
              ))}
              <button onClick={() => { onNavigate("contato"); setIsOpen(false); }} className="bg-brand-deep text-brand-beige p-5 rounded-2xl text-center font-black uppercase tracking-widest text-lg">Fale Conosco</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-deep">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-1/4 -left-1/4 w-[1000px] h-[1000px] bg-brand-gold rounded-full blur-[150px]"
        ></motion.div>
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-black uppercase tracking-[0.3em] mb-8">
              <Sparkles size={16} />
              <span>Marketing com Alma & Estratégia</span>
            </div>
            <h1 className="text-6xl md:text-8xl text-brand-beige mb-8 leading-[0.95] tracking-tighter">
              Elevar marcas com <span className="text-brand-gold italic font-serif">profundidade</span> e fé.
            </h1>
            <p className="text-xl md:text-2xl text-brand-gray mb-12 max-w-2xl leading-relaxed font-medium">
              Onde o propósito encontra a técnica. Criamos estratégias digitais que não apenas vendem, mas servem a uma missão maior.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="px-10 py-5 bg-brand-gold text-brand-deep rounded-full font-black text-xl hover:scale-105 transition-transform flex items-center gap-3 shadow-2xl shadow-brand-gold/20">
                Iniciar Jornada <ArrowUpRight size={24} />
              </button>
              <button className="px-10 py-5 border-2 border-brand-beige/30 text-brand-beige rounded-full font-bold text-xl hover:bg-brand-beige/10 transition-all backdrop-blur-sm">
                Nosso Manifesto
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="lg:col-span-5 relative hidden lg:block"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden border-[12px] border-brand-beige/5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                alt="Estratégia e Propósito" 
                className="w-full h-[650px] object-cover contrast-[1.05] brightness-[0.9]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent"></div>
            </div>
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-gold rounded-full flex items-center justify-center p-6 text-center shadow-2xl border-8 border-brand-deep rotate-[-10deg]"
            >
              <span className="text-brand-deep font-display font-black text-lg leading-tight uppercase tracking-tighter">Comunicação que Transcende</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-gold flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] font-black">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
};

const Manifesto = () => {
  return (
    <section id="manifesto" className="py-32 bg-brand-beige relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl mb-10 leading-none">O Manifesto <br/><span className="text-brand-gold italic">Gratia Plena</span></h2>
            <div className="w-24 h-1 bg-brand-gold mb-10"></div>
            <p className="text-2xl text-brand-medium font-bold leading-relaxed mb-8">
              "Não somos apenas uma agência. Somos um instrumento de serviço para quem busca a excelência com propósito."
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl text-brand-deep/80 leading-loose space-y-8 font-medium"
          >
            <p>
              Em um mundo saturado de ruído digital, a Gratia Plena nasce para resgatar a profundidade. Acreditamos que cada marca carrega uma vocação, e nosso papel é traduzir essa essência em estratégias que geram valor real.
            </p>
            <p>
              Unimos a <span className="text-brand-deep font-black">Técnica Impecável</span> à <span className="text-brand-deep font-black">Ética Cristã</span>. Onde outros veem apenas métricas, nós vemos pessoas. Onde outros buscam apenas o lucro, nós buscamos o impacto duradouro.
            </p>
            <button className="text-brand-gold font-black uppercase tracking-widest flex items-center gap-2 group">
              Conheça nossa história <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Arch Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-deep/5 -skew-x-12 translate-x-1/4 pointer-events-none"></div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Posicionamento Estratégico",
      desc: "Definição da alma da sua marca e como ela deve se apresentar ao mundo para atrair o público certo.",
      icon: <Target className="text-brand-gold" size={40} />,
      tags: ["Branding", "Consultoria", "DNA"]
    },
    {
      title: "Ecossistema Digital",
      desc: "Criação e gestão de canais que trabalham em harmonia: Instagram, LinkedIn, Site e E-mail.",
      icon: <Layers className="text-brand-gold" size={40} />,
      tags: ["Social Media", "Web", "CRM"]
    },
    {
      title: "Design de Autoridade",
      desc: "Identidade visual que transmite confiança imediata e eleva sua percepção de valor no mercado.",
      icon: <Shield className="text-brand-gold" size={40} />,
      tags: ["Logo", "Visual ID", "UI/UX"]
    },
    {
      title: "Tráfego com Propósito",
      desc: "Anúncios inteligentes que levam sua mensagem para quem realmente precisa do seu serviço.",
      icon: <Search className="text-brand-gold" size={40} />,
      tags: ["Ads", "SEO", "Growth"]
    }
  ];

  return (
    <section id="serviços" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-gold font-black uppercase tracking-[0.3em] text-sm mb-4 block">Nossas Soluções</span>
            <h2 className="text-5xl md:text-6xl">Serviços que elevam sua <span className="italic text-brand-medium">presença</span>.</h2>
          </div>
          <p className="text-brand-deep/60 max-w-xs font-medium">
            Desenvolvemos soluções personalizadas para profissionais que não aceitam o comum.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-12 rounded-[40px] bg-brand-beige group hover:bg-brand-deep transition-all duration-500 border border-brand-deep/5"
            >
              <div className="flex justify-between items-start mb-10">
                <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:bg-brand-gold transition-colors">
                  {s.icon}
                </div>
                <div className="flex gap-2">
                  {s.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-brand-deep/5 group-hover:bg-white/10 group-hover:text-brand-beige transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-3xl mb-6 group-hover:text-brand-beige transition-colors">{s.title}</h3>
              <p className="text-brand-deep/70 text-lg leading-relaxed mb-8 group-hover:text-brand-gray transition-colors">{s.desc}</p>
              <button className="flex items-center gap-2 text-brand-gold font-black uppercase tracking-widest text-sm group-hover:text-brand-gold">
                Saiba Mais <ArrowUpRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Methodology = () => {
  const steps = [
    {
      num: "01",
      title: "Imersão & Escuta",
      desc: "Entendemos profundamente sua história, seus valores e seus objetivos de longo prazo."
    },
    {
      num: "02",
      title: "Estratégia de Base",
      desc: "Construímos o alicerce da sua comunicação, definindo tom de voz e posicionamento."
    },
    {
      num: "03",
      title: "Execução Técnica",
      desc: "Colocamos em prática as ferramentas digitais com o mais alto padrão de qualidade."
    },
    {
      num: "04",
      title: "Acompanhamento",
      desc: "Analisamos resultados e ajustamos a rota para garantir crescimento constante."
    }
  ];

  return (
    <section id="metodologia" className="py-32 bg-brand-deep text-brand-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl mb-6">Nossa <span className="text-brand-gold italic">Metodologia</span></h2>
          <p className="text-brand-gray max-w-2xl mx-auto text-xl">Um processo estruturado para transformar propósito em resultados tangíveis.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-brand-gold/20 -translate-y-1/2"></div>
          
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center text-brand-deep font-display font-black text-2xl mb-8 shadow-[0_0_40px_rgba(184,134,11,0.3)]">
                {step.num}
              </div>
              <h4 className="text-2xl font-black mb-4">{step.title}</h4>
              <p className="text-brand-gray text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Cases = () => {
  const cases = [
    {
      title: "Dr. Gabriel Santos",
      category: "Médico & Palestrante",
      image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Instituto Sophia",
      category: "Educação Clássica",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Clínica Mater Dei",
      category: "Saúde da Família",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
    }
  ];

  return (
    <section id="cases" className="py-32 bg-brand-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-5xl md:text-6xl">Projetos que <br/><span className="text-brand-gold italic">Inspiram</span>.</h2>
          <button className="hidden md:block px-8 py-4 border-2 border-brand-deep text-brand-deep rounded-full font-black uppercase tracking-widest text-sm hover:bg-brand-deep hover:text-brand-beige transition-all">
            Ver Todos os Cases
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -15 }}
              className="group cursor-pointer"
            >
              <div className="rounded-[32px] overflow-hidden mb-6 relative aspect-[4/5]">
                <img 
                  src={c.image} 
                  alt={c.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-deep/20 group-hover:bg-brand-deep/40 transition-colors"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <span className="text-brand-gold font-black uppercase tracking-widest text-xs mb-2 block">{c.category}</span>
                  <h4 className="text-brand-beige text-2xl font-black">{c.title}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "A agência atende apenas clientes católicos?",
      a: "Embora nossa base de princípios seja católica, atendemos todos os profissionais que buscam uma comunicação ética, profissional e com profundidade estratégica."
    },
    {
      q: "Qual o tempo médio de um projeto de Branding?",
      a: "Um projeto completo de identidade visual e posicionamento leva, em média, de 4 a 6 semanas, garantindo tempo para imersão e refinamento técnico."
    },
    {
      q: "Vocês fazem gestão de tráfego pago?",
      a: "Sim, integramos a gestão de anúncios (Google e Meta) como parte de uma estratégia maior de crescimento e autoridade digital."
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl text-center mb-16">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-brand-deep/10">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex justify-between items-center text-left group"
              >
                <span className="text-xl font-bold text-brand-deep group-hover:text-brand-gold transition-colors">{faq.q}</span>
                <ChevronDown className={`transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-brand-deep/70 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 bg-brand-gold relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl text-brand-deep mb-10 leading-none tracking-tighter">Pronto para elevar <br/>sua comunicação?</h2>
          <p className="text-brand-deep/80 text-2xl mb-12 max-w-2xl mx-auto font-medium">
            Vamos construir juntos uma presença digital que reflete sua verdadeira essência.
          </p>
          <button className="px-12 py-6 bg-brand-deep text-brand-beige rounded-full font-black text-2xl hover:scale-105 transition-transform shadow-2xl">
            Agendar Consultoria Gratuita
          </button>
        </motion.div>
      </div>
      
      {/* Decorative Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-brand-deep/5 pointer-events-none select-none uppercase">
        GRATIA
      </div>
    </section>
  );
};

const Footer = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <footer id="contato" className="bg-brand-beige pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-20 mb-24">
          <div className="lg:col-span-5">
            <button onClick={() => onNavigate("home")} className="flex items-center gap-4 mb-10 text-left group">
              <div className="w-16 h-16 bg-brand-deep rounded-full flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform">
                <span className="text-brand-gold font-display font-black text-3xl">G</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-3xl leading-none uppercase tracking-wider">Gratia Plena</span>
                <span className="text-xs uppercase tracking-[0.4em] text-brand-medium font-bold">Estratégia & Marketing</span>
              </div>
            </button>
            <p className="text-brand-deep/70 text-xl mb-10 leading-relaxed">
              Ajudamos profissionais liberais e pequenos negócios a construírem presenças digitais consistentes que geram resultados através do marketing como instrumento de serviço.
            </p>
            <div className="flex gap-6">
              {[Instagram, Linkedin, Mail, Globe].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 rounded-2xl bg-white border border-brand-deep/10 flex items-center justify-center text-brand-deep hover:bg-brand-deep hover:text-brand-beige transition-all shadow-sm hover:shadow-xl">
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid md:grid-cols-3 gap-12">
            <div>
              <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Navegação</h4>
              <ul className="space-y-6 text-sm font-bold text-brand-deep/60">
                <li><button onClick={() => onNavigate("sobre")} className="hover:text-brand-gold transition-colors">Sobre Nós</button></li>
                <li><button onClick={() => onNavigate("servicos")} className="hover:text-brand-gold transition-colors">Serviços</button></li>
                <li><button onClick={() => onNavigate("home")} className="hover:text-brand-gold transition-colors">Metodologia</button></li>
                <li><button onClick={() => onNavigate("home")} className="hover:text-brand-gold transition-colors">Cases de Sucesso</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Contato</h4>
              <ul className="space-y-6 text-sm font-bold text-brand-deep/60">
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-brand-gold" />
                  contato@gratiaplena.com.br
                </li>
                <li className="flex items-center gap-3">
                  <MessageSquare size={18} className="text-brand-gold" />
                  +55 (11) 99999-9999
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Newsletter</h4>
              <p className="text-xs text-brand-deep/50 mb-4 font-bold">Receba insights sobre marketing e propósito.</p>
              <div className="flex flex-col gap-2">
                <input type="email" placeholder="Seu e-mail" className="px-4 py-3 rounded-xl bg-white border border-brand-deep/10 focus:outline-none focus:border-brand-gold text-sm" />
                <button className="bg-brand-deep text-brand-beige py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-brand-medium transition-colors">Inscrever</button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-deep/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-brand-deep/40 font-black uppercase tracking-[0.3em]">
          <span>© {new Date().getFullYear()} Gratia Plena Estratégia e Marketing.</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacidade</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Termos</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Cookies</a>
          </div>
          <span>Desenvolvido com Propósito</span>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "sobre":
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <section className="pt-40 pb-24 bg-brand-deep text-brand-beige">
              <div className="max-w-7xl mx-auto px-4">
                <h1 className="text-6xl md:text-8xl mb-8">Nossa <span className="text-brand-gold italic">Essência</span></h1>
                <p className="text-2xl text-brand-gray max-w-3xl leading-relaxed">
                  A Gratia Plena nasceu do desejo de elevar a comunicação digital a um patamar de serviço e verdade.
                </p>
              </div>
            </section>
            <Manifesto />
            <Methodology />
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="Equipe" className="rounded-[40px] shadow-2xl" referrerPolicy="no-referrer" />
                <div>
                  <h2 className="text-4xl mb-6">Uma equipe unida por valores.</h2>
                  <p className="text-lg text-brand-deep/70 leading-relaxed mb-8">
                    Não somos apenas técnicos; somos estrategistas que compartilham da sua visão de mundo. Cada projeto é tratado com a reverência que uma missão merece.
                  </p>
                  <button onClick={() => setCurrentPage("contato")} className="px-8 py-4 bg-brand-gold text-brand-deep rounded-full font-black uppercase tracking-widest">Trabalhe Conosco</button>
                </div>
              </div>
            </section>
          </motion.div>
        );
      case "servicos":
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <section className="pt-40 pb-24 bg-brand-beige">
              <div className="max-w-7xl mx-auto px-4">
                <h1 className="text-6xl md:text-8xl mb-8 text-brand-deep">Nossas <span className="text-brand-gold italic">Soluções</span></h1>
                <p className="text-2xl text-brand-medium max-w-3xl leading-relaxed">
                  Estratégias completas para quem busca impacto e autoridade no mundo digital.
                </p>
              </div>
            </section>
            <Services />
            <section className="py-24 bg-brand-deep text-brand-beige">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-4xl mb-12">Precisa de algo personalizado?</h2>
                <p className="text-xl text-brand-gray mb-12 max-w-2xl mx-auto">Desenvolvemos projetos sob medida para necessidades específicas de grandes profissionais.</p>
                <button onClick={() => setCurrentPage("contato")} className="px-10 py-5 bg-brand-gold text-brand-deep rounded-full font-black uppercase tracking-widest">Solicitar Orçamento</button>
              </div>
            </section>
          </motion.div>
        );
      case "contato":
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <section className="pt-40 pb-32 bg-brand-beige min-h-screen">
              <div className="max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-20">
                  <div>
                    <h1 className="text-6xl md:text-8xl mb-8 text-brand-deep leading-none">Vamos <span className="text-brand-gold italic">Conversar</span>?</h1>
                    <p className="text-xl text-brand-medium mb-12 leading-relaxed">
                      Estamos prontos para ouvir sua história e propor o melhor caminho para sua marca.
                    </p>
                    <div className="space-y-8">
                      <div className="flex gap-4 items-center">
                        <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center text-brand-deep"><Mail /></div>
                        <span className="text-xl font-bold">contato@gratiaplena.com.br</span>
                      </div>
                      <div className="flex gap-4 items-center">
                        <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center text-brand-deep"><Instagram /></div>
                        <span className="text-xl font-bold">@gratiaplena.mkt</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-12 rounded-[40px] shadow-xl border border-brand-deep/5">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-brand-deep/50">Nome</label>
                          <input type="text" className="p-4 rounded-xl bg-brand-beige/50 border border-transparent focus:border-brand-gold outline-none" placeholder="Seu nome" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-black uppercase tracking-widest text-brand-deep/50">E-mail</label>
                          <input type="email" className="p-4 rounded-xl bg-brand-beige/50 border border-transparent focus:border-brand-gold outline-none" placeholder="seu@email.com" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-black uppercase tracking-widest text-brand-deep/50">Assunto</label>
                        <select className="p-4 rounded-xl bg-brand-beige/50 border border-transparent focus:border-brand-gold outline-none">
                          <option>Estratégia Digital</option>
                          <option>Identidade Visual</option>
                          <option>Gestão de Redes</option>
                          <option>Outros</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-black uppercase tracking-widest text-brand-deep/50">Mensagem</label>
                        <textarea rows={4} className="p-4 rounded-xl bg-brand-beige/50 border border-transparent focus:border-brand-gold outline-none resize-none" placeholder="Como podemos ajudar?"></textarea>
                      </div>
                      <button className="w-full py-5 bg-brand-deep text-brand-beige rounded-xl font-black uppercase tracking-widest text-lg hover:bg-brand-medium transition-colors">Enviar Mensagem</button>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        );
      default:
        return (
          <>
            <Hero />
            <Manifesto />
            <Services />
            <Methodology />
            <Cases />
            <FAQ />
            <CTA />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen selection:bg-brand-gold selection:text-brand-deep bg-brand-beige">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      <main>
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
