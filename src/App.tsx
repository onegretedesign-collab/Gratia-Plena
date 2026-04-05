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
  Instagram, 
  Linkedin,
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  MessageSquare,
  Globe,
  Quote,
  ClipboardList,
  Users,
  GraduationCap,
  BarChart3,
  TrendingUp,
  ThumbsUp,
  MousePointer2,
  FileText,
  Magnet,
  Star,
  PenTool,
  Layout,
  Megaphone,
  Code,
  Video,
  Check,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Filter,
  Search,
  Calendar,
  Phone,
  Mail,
  User,
  Lock,
  LogOut,
  ExternalLink,
  Trash2,
  MoreVertical
} from "lucide-react";
import React, { useState, useEffect, MouseEvent, FormEvent } from "react";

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
          <button onClick={() => onNavigate("home")} className="flex items-center group">
            <img 
              src="https://i.postimg.cc/tg3rvxF2/Logo_Gratia_Plena_horizontal_Branca_sem_tagline.png" 
              alt="Gratia Plena" 
              className={`h-12 w-auto transition-all duration-300 ${scrolled || currentPage !== "home" ? "brightness-0 opacity-80" : ""}`}
              referrerPolicy="no-referrer"
            />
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
            <button 
              onClick={() => onNavigate("consultoria")}
              className="px-7 py-3 bg-brand-gold text-brand-deep rounded-full text-sm font-black uppercase tracking-widest hover:bg-brand-beige hover:shadow-xl transition-all border-2 border-brand-gold"
            >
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
              <button 
                onClick={() => { onNavigate("consultoria"); setIsOpen(false); }}
                className="bg-brand-deep text-brand-beige p-5 rounded-2xl text-left font-black uppercase tracking-widest text-lg"
              >
                Fale Conosco
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-start pt-[10vh] md:pt-[12vh] overflow-hidden">
      {/* Full Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.postimg.cc/13791pm8/Banner-2.jpg" 
          alt="Gratia Plena Banner" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-1/4 -left-1/4 w-[1000px] h-[1000px] bg-brand-gold rounded-full blur-[150px]"
        ></motion.div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-start text-left min-h-[75vh] justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-[10px] font-black uppercase tracking-[0.3em] mb-8">
                <Sparkles size={14} />
                <span>Marketing com Alma & Estratégia</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl text-brand-beige leading-[0.95] tracking-tighter">
                Elevar marcas com <span className="text-brand-gold italic font-serif">profundidade</span> e fé.
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-brand-gray leading-relaxed font-medium max-w-2xl">
              Onde o propósito encontra a técnica. Criamos estratégias digitais que não apenas vendem, mas servem a uma missão maior.
            </p>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-gold flex flex-col items-center gap-2 opacity-50 z-20"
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
            <h2 className="text-5xl md:text-7xl mb-10 leading-none">Sobre nós <br/><span className="text-brand-gold italic">Gratia Plena</span></h2>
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
  const categories = [
    {
      title: "Intelligence",
      image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=2070&auto=format&fit=crop",
      services: [
        {
          title: "Planejamento Estratégico",
          desc: "Consultoria para o planejamento estratégico e posicionamento de instituições e empresas católicas.",
          icon: <ClipboardList size={20} />
        },
        {
          title: "Consultoria de Marketing",
          desc: "Direcionamento estratégico para as ações de marketing e estruturação de equipes.",
          icon: <Users size={20} />
        },
        {
          title: "Capacitação e formações",
          desc: "Cursos e treinamentos em marketing, inovação, transformação digital e gestão eclesial.",
          icon: <GraduationCap size={20} />
        },
        {
          title: "Gestão por dados",
          desc: "Implementação de sistemas de acompanhamento com base em dados reais para decisões mais assertivas.",
          icon: <BarChart3 size={20} />
        },
        {
          title: "Growth Marketing",
          desc: "Estratégia com foco no aumento de vendas, alcance e fidelização de público.",
          icon: <TrendingUp size={20} />
        }
      ]
    },
    {
      title: "Digital",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
      services: [
        {
          title: "Redes Sociais",
          desc: "Planejamento, produção e gestão de conteúdos criativos e relevantes.",
          icon: <ThumbsUp size={20} />
        },
        {
          title: "Tráfego pago",
          desc: "Criação, gestão e otimização de anúncios pagos em plataformas como Google e Meta Ads.",
          icon: <MousePointer2 size={20} />
        },
        {
          title: "Marketing de conteúdo",
          desc: "Produção de textos e materiais que fortalecem a marca e melhoram o posicionamento digital.",
          icon: <FileText size={20} />
        },
        {
          title: "Inbound Marketing",
          desc: "Estratégia para atrair, nutrir e manter o relacionamento com seu público.",
          icon: <Magnet size={20} />
        },
        {
          title: "Marketing de influência",
          desc: "Ações com pessoas de referência no meio católico para ampliar sua mensagem.",
          icon: <Star size={20} />
        }
      ]
    },
    {
      title: "Creativity",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
      services: [
        {
          title: "Branding",
          desc: "Desenvolvimento de identidade visual e posicionamento de marcas católicas.",
          icon: <PenTool size={20} />
        },
        {
          title: "Design",
          desc: "Desenvolvimento de peças, projetos visuais e produtos com criatividade e senso estético.",
          icon: <Layout size={20} />
        },
        {
          title: "Campanhas",
          desc: "Ações completas, integrando meios online e offline com estratégia e propósito.",
          icon: <Megaphone size={20} />
        },
        {
          title: "Desenvolvimento Web",
          desc: "Criação de sites e e-commerces modernos, funcionais e alinhados à experiência do usuário.",
          icon: <Code size={20} />
        },
        {
          title: "Vídeos e animações",
          desc: "Produções audiovisuais que transmitem sua mensagem com emoção, clareza e impacto.",
          icon: <Video size={20} />
        }
      ]
    }
  ];

  return (
    <section id="serviços" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-24">
          <span className="text-brand-gold font-black uppercase tracking-[0.4em] text-sm mb-4 block">Soluções</span>
          <h2 className="text-5xl md:text-6xl font-display font-black text-brand-deep">Nossos <span className="italic text-brand-gold">Serviços</span></h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col"
            >
              {/* Category Header Image */}
              <div className="relative h-48 mb-12 rounded-[40px] overflow-hidden group">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-deep/40 flex items-center justify-center">
                  <h3 className="text-4xl font-display font-black text-white tracking-widest uppercase">{cat.title}</h3>
                </div>
              </div>

              {/* Services List */}
              <div className="space-y-10">
                {cat.services.map((s, j) => (
                  <div key={j} className="flex gap-5 group">
                    <div className="w-12 h-12 rounded-2xl bg-brand-beige flex items-center justify-center text-brand-deep group-hover:bg-brand-gold group-hover:text-brand-deep transition-all duration-300 shrink-0 shadow-sm">
                      {s.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-brand-deep mb-2 group-hover:text-brand-gold transition-colors">{s.title}</h4>
                      <p className="text-sm text-brand-deep/60 leading-relaxed font-medium">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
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
        <div className="text-left mb-24">
          <h2 className="text-5xl md:text-7xl mb-6">Nossa <span className="text-brand-gold italic">Metodologia</span></h2>
          <p className="text-brand-gray max-w-2xl text-xl">Um processo estruturado para transformar propósito em resultados tangíveis.</p>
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
              className="relative z-10 flex flex-col items-start text-left"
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
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const cases = [
    {
      title: "Criações que inspiram",
      category: "Social Media",
      image: "https://i.postimg.cc/W4zK9n24/Post-01.png",
      description: "Estratégia de conteúdo focada em autoridade e conexão. Cada post é planejado para transmitir a essência da marca com clareza e propósito."
    },
    {
      title: "Criações que inspiram",
      category: "Design",
      image: "https://i.postimg.cc/wBMPWV6g/Post-02.png",
      description: "Design que comunica sem ruídos. Identidade visual que une a estética clássica à modernidade digital, elevando a percepção de valor."
    },
    {
      title: "Criações que inspiram",
      category: "Estratégia",
      image: "https://i.postimg.cc/TP1Sk9R1/Post-03.png",
      description: "Planejamento estratégico que transforma seguidores em uma comunidade fiel. Foco em resultados reais e crescimento sustentável."
    }
  ];

  const nextCase = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % cases.length);
    }
  };

  const prevCase = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + cases.length) % cases.length);
    }
  };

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
              onClick={() => setSelectedIdx(i)}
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

      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center p-4 bg-brand-deep/95 backdrop-blur-xl overflow-y-auto pt-20 md:pt-4"
            onClick={() => setSelectedIdx(null)}
          >
            {/* Fixed Close Button for Mobile/Desktop */}
            <button 
              className="fixed top-6 right-6 z-[110] text-brand-beige hover:text-brand-gold transition-colors bg-brand-deep/50 p-2 rounded-full backdrop-blur-md border border-brand-beige/10"
              onClick={() => setSelectedIdx(null)}
            >
              <X size={32} />
            </button>

            <div className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center my-auto" onClick={(e) => e.stopPropagation()}>
              <div className="relative group">
                <motion.img 
                  key={selectedIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  src={cases[selectedIdx].image} 
                  alt={cases[selectedIdx].title} 
                  className="w-full rounded-[40px] shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-y-0 -left-6 -right-6 flex items-center justify-between pointer-events-none">
                  <button 
                    onClick={prevCase}
                    className="w-12 h-12 bg-brand-gold text-brand-deep rounded-full flex items-center justify-center pointer-events-auto hover:bg-brand-beige transition-colors shadow-xl"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={nextCase}
                    className="w-12 h-12 bg-brand-gold text-brand-deep rounded-full flex items-center justify-center pointer-events-auto hover:bg-brand-beige transition-colors shadow-xl"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>

              <div className="text-left">
                <span className="text-brand-gold font-black uppercase tracking-[0.4em] text-sm mb-4 block">
                  {cases[selectedIdx].category}
                </span>
                <h3 className="text-4xl md:text-5xl text-brand-beige mb-8 leading-tight">
                  {cases[selectedIdx].title}
                </h3>
                <p className="text-xl text-brand-gray leading-relaxed mb-12">
                  {cases[selectedIdx].description}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href={`https://wa.me/5564984040957?text=${encodeURIComponent(`Olá! Tenho interesse em fechar um projeto como este: "${cases[selectedIdx].title}" (${cases[selectedIdx].category}).\n\nReferência: ${cases[selectedIdx].image}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSelectedIdx(null)}
                    className="px-8 py-4 bg-brand-gold text-brand-deep rounded-full font-black uppercase tracking-widest text-sm hover:bg-brand-beige transition-colors shadow-lg"
                  >
                    Fechar Projeto
                  </a>
                  <button 
                    onClick={() => setSelectedIdx(null)}
                    className="px-8 py-4 border-2 border-brand-gold text-brand-gold rounded-full font-black uppercase tracking-widest text-sm hover:bg-brand-gold hover:text-brand-deep transition-colors"
                  >
                    Voltar
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Dra. Maria Silva",
      role: "Médica Dermatologista",
      text: "A Gratia Plena transformou minha presença digital. Hoje, meus pacientes chegam até mim por causa da autoridade que construímos juntos.",
      image: "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Pe. João Paulo",
      role: "Diretor de Instituição",
      text: "Uma equipe que entende nossos valores e sabe como traduzi-los para o mundo digital com técnica e reverência.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Ana Beatriz",
      role: "Empreendedora",
      text: "Estratégia que entrega resultados reais. Meu faturamento cresceu 40% após a implementação do novo ecossistema digital.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-left mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-black text-brand-deep mb-6">
            Vozes que <span className="text-brand-gold italic">Confiam</span>
          </h2>
          <p className="text-xl text-brand-medium max-w-2xl mx-auto">
            Histórias de quem elevou sua marca com propósito e estratégia.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-10 rounded-[40px] bg-brand-beige/30 border border-brand-deep/5 relative group hover:bg-brand-deep hover:text-brand-beige transition-all duration-500"
            >
              <div className="mb-8">
                <Quote className="text-brand-gold w-12 h-12 opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-lg leading-relaxed mb-10 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-brand-gold"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-black uppercase tracking-widest text-sm">{t.name}</h4>
                  <p className="text-xs opacity-60 font-bold">{t.role}</p>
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
        <h2 className="text-4xl md:text-5xl text-left mb-16">Perguntas Frequentes</h2>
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

const ContactForm = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    assunto: "Estratégia Digital",
    mensagem: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nome.trim()) newErrors.nome = "O nome é obrigatório.";
    if (!formData.email.trim()) {
      newErrors.email = "O e-mail é obrigatório.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "E-mail inválido.";
    }
    if (!formData.mensagem.trim()) newErrors.mensagem = "A mensagem é obrigatória.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ nome: "", email: "", assunto: "Estratégia Digital", mensagem: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  return (
    <div className="bg-white p-6 md:p-12 rounded-[32px] md:rounded-[40px] shadow-xl border border-brand-deep/5">
      {isSuccess ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="w-20 h-20 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h3 className="text-2xl font-black text-brand-deep mb-4">Mensagem Enviada!</h3>
          <p className="text-brand-deep/60">Obrigado pelo contato. Em breve nossa equipe entrará em contato com você.</p>
        </motion.div>
      ) : (
        <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-brand-deep/50">Nome</label>
              <input 
                type="text" 
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
                className={`p-4 rounded-xl bg-brand-beige/50 border ${errors.nome ? 'border-red-500' : 'border-transparent'} focus:border-brand-gold outline-none transition-colors`} 
                placeholder="Seu nome" 
              />
              {errors.nome && <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.nome}</span>}
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-brand-deep/50">E-mail</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={`p-4 rounded-xl bg-brand-beige/50 border ${errors.email ? 'border-red-500' : 'border-transparent'} focus:border-brand-gold outline-none transition-colors`} 
                placeholder="seu@email.com" 
              />
              {errors.email && <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.email}</span>}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black uppercase tracking-widest text-brand-deep/50">Assunto</label>
            <select 
              value={formData.assunto}
              onChange={(e) => setFormData({...formData, assunto: e.target.value})}
              className="p-4 rounded-xl bg-brand-beige/50 border border-transparent focus:border-brand-gold outline-none"
            >
              <option>Estratégia Digital</option>
              <option>Identidade Visual</option>
              <option>Gestão de Redes</option>
              <option>Outros</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black uppercase tracking-widest text-brand-deep/50">Mensagem</label>
            <textarea 
              rows={4} 
              value={formData.mensagem}
              onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
              className={`p-4 rounded-xl bg-brand-beige/50 border ${errors.mensagem ? 'border-red-500' : 'border-transparent'} focus:border-brand-gold outline-none resize-none transition-colors`} 
              placeholder="Como podemos ajudar?"
            ></textarea>
            {errors.mensagem && <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.mensagem}</span>}
          </div>
          <button 
            disabled={isSubmitting}
            className="w-full py-5 bg-brand-deep text-brand-beige rounded-xl font-black uppercase tracking-widest text-lg hover:bg-brand-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-brand-beige/30 border-t-brand-beige rounded-full animate-spin"></div>
                Enviando...
              </>
            ) : "Enviar Mensagem"}
          </button>
        </form>
      )}
    </div>
  );
};

const CTA = ({ currentPage, onNavigate }: { currentPage: string; onNavigate: (page: string) => void }) => {
  return (
    <section className="py-32 bg-brand-gold relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-left relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl text-brand-deep mb-10 leading-none tracking-tighter">Pronto para elevar <br/>sua comunicação?</h2>
          <p className="text-brand-deep/80 text-2xl mb-12 max-w-2xl font-medium">
            Vamos construir juntos uma presença digital que reflete sua verdadeira essência.
          </p>
          <motion.button 
            onClick={() => onNavigate("consultoria")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-12 py-6 bg-brand-deep text-brand-beige rounded-full font-black text-2xl shadow-2xl transition-shadow hover:shadow-brand-deep/20"
          >
            Agendar Consultoria Gratuita
          </motion.button>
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
            <button onClick={() => onNavigate("home")} className="flex items-center mb-10 text-left group">
              <img 
                src="https://i.postimg.cc/tg3rvxF2/Logo_Gratia_Plena_horizontal_Branca_sem_tagline.png" 
                alt="Gratia Plena" 
                className="h-16 w-auto brightness-0 opacity-80 transition-all group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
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
                  +55 (64) 98404-0957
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
          <button 
            onClick={() => onNavigate("login")}
            className="hover:text-brand-gold transition-colors cursor-default"
          >
            © {new Date().getFullYear()} Gratia Plena Estratégia e Marketing.
          </button>
          
          <motion.button
            onClick={() => onNavigate("login")}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-brand-deep/40 hover:text-brand-gold transition-colors font-black uppercase tracking-[0.2em] group"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-brand-gold group-hover:animate-pulse" />
            Dashboard
          </motion.button>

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

interface ConsultoriaMessage {
  id: string;
  timestamp: string;
  nome: string;
  empresa: string;
  email: string;
  contato: string;
  cidade: string;
  nicho: string;
  objetivos: string;
  necessidades: string;
  status: "novo" | "contatado" | "arquivado";
}

const Login = ({ onLogin }: { onLogin: () => void }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedUser = username.trim().toLowerCase();
    const normalizedPass = password.trim().toLowerCase();
    
    // Permitir "cheio de graça", "cheio de graca" ou "gratiaplena"
    const isUserValid = normalizedUser === "cheio de graça" || 
                        normalizedUser === "cheio de graca" || 
                        normalizedUser === "gratiaplena";
                        
    // Permitir "gp123456" (independente de maiúsculas/minúsculas)
    const isPassValid = normalizedPass === "gp123456";

    if (isUserValid && isPassValid) {
      onLogin();
    } else {
      setError("Credenciais inválidas. Tente novamente.");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-brand-beige px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white p-12 rounded-[40px] shadow-2xl border border-brand-deep/5"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock className="text-brand-gold" size={32} />
          </div>
          <h2 className="text-3xl font-black text-brand-deep uppercase tracking-tight">Área Restrita</h2>
          <p className="text-brand-deep/40 text-xs font-bold uppercase tracking-widest mt-2">Acesso do Proprietário</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">Usuário</label>
            <div className="relative">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-deep/20" size={18} />
              <input 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required 
                type="text" 
                placeholder="Seu login" 
                className="w-full pl-14 pr-6 py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-deep/20" size={18} />
              <input 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                type="password" 
                placeholder="••••••••" 
                className="w-full pl-14 pr-6 py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium" 
              />
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-xs font-bold uppercase tracking-widest text-center">{error}</p>
          )}

          <button 
            type="submit" 
            className="w-full py-5 bg-brand-deep text-brand-beige rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-brand-medium transition-all shadow-xl"
          >
            Entrar no Dashboard
          </button>
        </form>
      </motion.div>
    </section>
  );
};

const Dashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [messages, setMessages] = useState<ConsultoriaMessage[]>([]);
  const [filter, setFilter] = useState<"todos" | "novo" | "contatado" | "arquivado">("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API delay for a robust loading feel
    const timer = setTimeout(() => {
      const stored = JSON.parse(localStorage.getItem("consultoria_messages") || "[]");
      setMessages(stored);
      setIsLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  const updateStatus = (id: string, newStatus: ConsultoriaMessage["status"]) => {
    const updated = messages.map(m => m.id === id ? { ...m, status: newStatus } : m);
    setMessages(updated);
    localStorage.setItem("consultoria_messages", JSON.stringify(updated));
  };

  const deleteMessage = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta mensagem?")) {
      const updated = messages.filter(m => m.id !== id);
      setMessages(updated);
      localStorage.setItem("consultoria_messages", JSON.stringify(updated));
    }
  };

  const filteredMessages = messages.filter(m => {
    const matchesFilter = filter === "todos" || m.status === filter;
    const matchesSearch = 
      m.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
      m.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section className="min-h-screen bg-brand-beige pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              <Shield size={12} />
              <span>Painel de Controle</span>
            </div>
            <h1 className="text-5xl md:text-7xl text-brand-deep leading-none tracking-tighter">Mensagens <span className="text-brand-gold italic">Recebidas</span></h1>
          </div>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-brand-deep/40 hover:text-red-500 transition-colors font-black uppercase tracking-widest text-xs group"
          >
            <LogOut size={16} className="group-hover:translate-x-1 transition-transform" />
            Sair do Painel
          </button>
        </div>

        {/* Filters & Search */}
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-brand-deep/5 mb-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {(["todos", "novo", "contatado", "arquivado"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === f ? "bg-brand-gold text-brand-deep" : "bg-brand-beige/50 text-brand-deep/40 hover:bg-brand-beige"}`}
              >
                {f}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-deep/20" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nome, empresa ou e-mail..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3 rounded-full bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all text-sm font-medium"
            />
          </div>
        </div>

        {/* Messages List */}
        <div className="space-y-6">
          {isLoading ? (
            // Skeleton Loading State
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-[32px] p-8 shadow-xl border border-brand-deep/5 animate-pulse">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-1/3 space-y-6">
                    <div className="space-y-3">
                      <div className="h-8 bg-brand-beige rounded-xl w-3/4"></div>
                      <div className="h-4 bg-brand-beige rounded-lg w-1/2"></div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-4 bg-brand-beige rounded-lg w-full"></div>
                      <div className="h-4 bg-brand-beige rounded-lg w-full"></div>
                      <div className="h-4 bg-brand-beige rounded-lg w-2/3"></div>
                    </div>
                  </div>
                  <div className="lg:w-1/2 space-y-6 lg:border-l lg:border-brand-deep/5 lg:pl-8">
                    <div className="h-4 bg-brand-beige rounded-lg w-1/4"></div>
                    <div className="h-16 bg-brand-beige rounded-xl w-full"></div>
                    <div className="h-16 bg-brand-beige rounded-xl w-full"></div>
                  </div>
                </div>
              </div>
            ))
          ) : filteredMessages.length > 0 ? (
            filteredMessages.map((msg) => (
              <motion.div 
                layout
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[32px] p-8 shadow-xl border border-brand-deep/5 hover:border-brand-gold/30 transition-all group"
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Left: User Info */}
                  <div className="lg:w-1/3 space-y-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-black text-brand-deep leading-tight mb-1">{msg.nome}</h3>
                        <p className="text-brand-gold font-bold text-sm italic">{msg.empresa}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${msg.status === 'novo' ? 'bg-green-100 text-green-600' : msg.status === 'contatado' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                        {msg.status}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-brand-deep/60 text-sm font-medium">
                        <Mail size={16} className="text-brand-gold" />
                        <a href={`mailto:${msg.email}`} className="hover:text-brand-gold transition-colors">{msg.email}</a>
                      </div>
                      <div className="flex items-center gap-3 text-brand-deep/60 text-sm font-medium">
                        <Phone size={16} className="text-brand-gold" />
                        <a href={`https://wa.me/${msg.contato.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors flex items-center gap-2">
                          {msg.contato}
                          <ExternalLink size={12} />
                        </a>
                      </div>
                      <div className="flex items-center gap-3 text-brand-deep/60 text-sm font-medium">
                        <Globe size={16} className="text-brand-gold" />
                        <span>{msg.cidade}</span>
                      </div>
                      <div className="flex items-center gap-3 text-brand-deep/60 text-sm font-medium">
                        <Calendar size={16} className="text-brand-gold" />
                        <span>{new Date(msg.timestamp).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle: Content */}
                  <div className="lg:w-1/2 space-y-6 lg:border-l lg:border-brand-deep/5 lg:pl-8">
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-deep/30 mb-2">Nicho de Atuação</h4>
                      <p className="text-brand-deep font-medium">{msg.nicho}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-deep/30 mb-2">Objetivos</h4>
                      <p className="text-brand-deep/80 text-sm leading-relaxed">{msg.objetivos}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-deep/30 mb-2">Necessidades</h4>
                      <p className="text-brand-deep/80 text-sm leading-relaxed">{msg.necessidades}</p>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="lg:w-auto flex lg:flex-col gap-3 justify-end lg:justify-start lg:pl-8 lg:border-l lg:border-brand-deep/5">
                    <button 
                      onClick={() => updateStatus(msg.id, "contatado")}
                      className="p-3 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-100 transition-colors title='Marcar como Contatado'"
                    >
                      <Check size={20} />
                    </button>
                    <button 
                      onClick={() => updateStatus(msg.id, "arquivado")}
                      className="p-3 bg-gray-50 text-gray-500 rounded-2xl hover:bg-gray-100 transition-colors title='Arquivar'"
                    >
                      <Zap size={20} />
                    </button>
                    <button 
                      onClick={() => deleteMessage(msg.id)}
                      className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-colors title='Excluir'"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-24 bg-white rounded-[40px] border border-dashed border-brand-deep/10">
              <div className="w-20 h-20 bg-brand-beige/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="text-brand-deep/20" size={40} />
              </div>
              <h3 className="text-2xl font-black text-brand-deep mb-2 uppercase tracking-tight">Nenhuma mensagem encontrada</h3>
              <p className="text-brand-deep/40 font-medium">Aguarde novos contatos ou tente um filtro diferente.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const ConsultoriaForm = ({ onBack }: { onBack: () => void }) => {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    
    const formData = new FormData(e.currentTarget);
    const newMessage: ConsultoriaMessage = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString(),
      nome: formData.get("nome") as string,
      empresa: formData.get("empresa") as string,
      email: formData.get("email") as string,
      contato: formData.get("contato") as string,
      cidade: formData.get("cidade") as string,
      nicho: formData.get("nicho") as string,
      objetivos: formData.get("objetivos") as string,
      necessidades: formData.get("necessidades") as string,
      status: "novo"
    };

    // Save to localStorage
    const existingMessages = JSON.parse(localStorage.getItem("consultoria_messages") || "[]");
    localStorage.setItem("consultoria_messages", JSON.stringify([newMessage, ...existingMessages]));

    // Simulate API call
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return (
      <section className="min-h-screen flex items-center justify-center bg-brand-beige px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-8 md:p-12 rounded-[32px] md:rounded-[40px] shadow-2xl text-center border border-brand-deep/5"
        >
          <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8">
            <Check className="text-brand-gold" size={32} />
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-brand-deep mb-4 uppercase tracking-tight">Solicitação Enviada</h2>
          <p className="text-brand-deep/60 mb-8 md:mb-10 font-medium text-sm md:text-base">
            Recebemos seus dados. Nossa equipe analisará seu perfil e entrará em contato em breve para agendar sua consultoria.
          </p>
          <button 
            onClick={onBack}
            className="w-full py-4 md:py-5 bg-brand-deep text-brand-beige rounded-2xl font-black uppercase tracking-widest hover:bg-brand-medium transition-all text-sm md:text-base"
          >
            Voltar ao Início
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="min-h-screen pt-32 md:pt-40 pb-16 md:pb-24 bg-brand-beige px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <button 
            onClick={onBack}
            className="absolute -top-12 md:-top-20 left-0 flex items-center gap-2 text-brand-deep/40 hover:text-brand-gold transition-colors font-black uppercase tracking-widest text-[10px] md:text-xs group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Voltar
          </button>

          <div className="text-center mb-10 md:mb-16">
            <h1 className="text-4xl md:text-7xl text-brand-deep mb-4 md:mb-6 leading-none tracking-tighter">Agendar <span className="text-brand-gold italic">Consultoria</span></h1>
            <p className="text-lg md:text-xl text-brand-medium font-medium max-w-xl mx-auto px-4">
              Preencha os detalhes abaixo para que possamos entender melhor sua necessidade e preparar uma análise estratégica.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-6 md:p-12 rounded-[32px] md:rounded-[40px] shadow-2xl border border-brand-deep/5 space-y-6 md:space-y-8">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">Nome Completo</label>
                <input name="nome" required type="text" placeholder="Como podemos te chamar?" className="w-full px-5 md:px-6 py-3 md:py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium text-sm md:text-base" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">Nome da Empresa / Projeto</label>
                <input name="empresa" required type="text" placeholder="Sua marca ou negócio" className="w-full px-5 md:px-6 py-3 md:py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium text-sm md:text-base" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">E-mail Profissional</label>
                <input name="email" required type="email" placeholder="seu@email.com" className="w-full px-5 md:px-6 py-3 md:py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium text-sm md:text-base" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">WhatsApp / Contato</label>
                <input name="contato" required type="tel" placeholder="(00) 00000-0000" className="w-full px-5 md:px-6 py-3 md:py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium text-sm md:text-base" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">Cidade / Estado</label>
                <input name="cidade" required type="text" placeholder="Onde você está localizado?" className="w-full px-5 md:px-6 py-3 md:py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium text-sm md:text-base" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">Nicho de Atuação</label>
                <input name="nicho" required type="text" placeholder="Ex: Saúde, Educação, Comércio..." className="w-full px-5 md:px-6 py-3 md:py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium text-sm md:text-base" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">O que você pensa em fazer? (Seus Objetivos)</label>
              <textarea name="objetivos" required rows={4} placeholder="Descreva brevemente o que você busca alcançar no digital..." className="w-full px-5 md:px-6 py-3 md:py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium resize-none text-sm md:text-base"></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-brand-deep/40 ml-1">O que mais você precisa hoje?</label>
              <textarea name="necessidades" required rows={4} placeholder="Quais são suas maiores dores ou necessidades atuais?" className="w-full px-5 md:px-6 py-3 md:py-4 rounded-2xl bg-brand-beige/30 border border-brand-deep/5 focus:outline-none focus:border-brand-gold transition-all font-medium resize-none text-sm md:text-base"></textarea>
            </div>

            <button 
              disabled={status === "loading"}
              type="submit" 
              className="w-full py-5 md:py-6 bg-brand-deep text-brand-beige rounded-2xl font-black uppercase tracking-[0.1em] md:tracking-[0.2em] hover:bg-brand-medium transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-70 text-sm md:text-base"
            >
              {status === "loading" ? (
                <div className="w-6 h-6 border-4 border-brand-beige/30 border-t-brand-beige rounded-full animate-spin"></div>
              ) : (
                <>
                  Solicitar Consultoria Gratuita
                  <ArrowRight size={20} />
                </>
              )}
            </button>

            <p className="text-center text-[10px] text-brand-deep/30 font-bold uppercase tracking-widest">
              Sua privacidade é sagrada. Seus dados estão seguros conosco.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const SEO_DATA: Record<string, { title: string; description: string }> = {
  home: {
    title: "Gratia Plena | Estratégia & Marketing Católico com Profundidade",
    description: "Agência de marketing católico focada em elevar marcas com técnica, propósito e fé. Estratégias digitais com profundidade para o evangelho.",
  },
  sobre: {
    title: "Nossa Essência | Gratia Plena",
    description: "Conheça a história e os valores da Gratia Plena. Unimos princípios católicos à estratégia digital para servir à sua missão.",
  },
  servicos: {
    title: "Nossas Soluções | Gratia Plena",
    description: "Estratégias completas de Intelligence, Digital e Creativity para quem busca impacto e autoridade no mundo digital.",
  },
  contato: {
    title: "Fale Conosco | Gratia Plena",
    description: "Entre em contato com a Gratia Plena. Estamos prontos para ouvir sua história e elevar sua comunicação digital.",
  },
  metodologia: {
    title: "Nosso Método | Gratia Plena",
    description: "Conheça a metodologia da Gratia Plena: do diagnóstico à escala, com foco em resultados e fidelidade ao propósito.",
  },
  consultoria: {
    title: "Agendar Consultoria | Gratia Plena",
    description: "Preencha o formulário para agendar sua consultoria gratuita e elevar sua presença digital com estratégia e propósito.",
  },
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-brand-deep text-brand-beige rounded-2xl shadow-2xl flex items-center justify-center hover:bg-brand-gold hover:text-brand-deep transition-all group border border-brand-beige/10"
        >
          <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Scroll to top and update SEO on page change
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Update SEO
    const seo = SEO_DATA[currentPage] || SEO_DATA.home;
    document.title = seo.title;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", seo.description);
    }
  }, [currentPage]);

  const renderPage = () => {
    if (currentPage === "login") {
      return <Login onLogin={() => { setIsAuthenticated(true); setCurrentPage("dashboard"); }} />;
    }
    
    if (currentPage === "dashboard") {
      if (!isAuthenticated) {
        setCurrentPage("login");
        return null;
      }
      return <Dashboard onLogout={() => { setIsAuthenticated(false); setCurrentPage("home"); }} />;
    }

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
                  <a 
                    href={`https://wa.me/5564984040957?text=${encodeURIComponent("Olá! Conheci a essência da Gratia Plena e gostaria de conversar sobre como podemos trabalhar juntos.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-8 py-4 bg-brand-gold text-brand-deep rounded-full font-black uppercase tracking-widest"
                  >
                    Trabalhe Conosco
                  </a>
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
              <div className="max-w-7xl mx-auto px-4 text-left">
                <h2 className="text-4xl mb-12">Precisa de algo personalizado?</h2>
                <p className="text-xl text-brand-gray mb-12 max-w-2xl">Desenvolvemos projetos sob medida para necessidades específicas de grandes profissionais.</p>
                <a 
                  href={`https://wa.me/5564984040957?text=${encodeURIComponent("Olá! Vi as soluções da Gratia Plena e gostaria de solicitar um orçamento personalizado.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-10 py-5 bg-brand-gold text-brand-deep rounded-full font-black uppercase tracking-widest"
                >
                  Solicitar Orçamento
                </a>
              </div>
            </section>
          </motion.div>
        );
      case "consultoria":
        return <ConsultoriaForm onBack={() => setCurrentPage("home")} />;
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
                  <ContactForm />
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
            <Testimonials />
            <FAQ />
            <CTA currentPage={currentPage} onNavigate={setCurrentPage} />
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
      <ScrollToTop />
    </div>
  );
}
