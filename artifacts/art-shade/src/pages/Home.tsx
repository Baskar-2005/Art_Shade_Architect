import { useEffect, useState, ReactNode, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import {
  Menu, X, ChevronRight, ChevronLeft, Building2, Layers, 
  Map, Home as HomeIcon, Warehouse, Trees, Compass, Hammer, 
  Leaf, Sun, Wind, Droplets, Droplet, Star, ArrowRight, Phone, Mail, Check,
  Lightbulb, Zap, CloudRain, ThermometerSun, ShieldCheck, Award, Moon, SunMedium,
  User, MessageSquare, MapPin, Briefcase, IndianRupee
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import heroImg from "@/assets/images/hero.png";
import aboutImg from "@/assets/images/about.png";
import philDesignImg from "@/assets/images/philosophy-design.png";
import philLightImg from "@/assets/images/philosophy-light.png";
import philNatureImg from "@/assets/images/philosophy-nature.png";
import p1Img from "@/assets/images/project-1.png";
import p2Img from "@/assets/images/project-2.png";
import p3Img from "@/assets/images/project-3.png";
import p4Img from "@/assets/images/project-4.png";
import architectImg from "@/assets/images/architect.png";
import before1Img from "@/assets/images/before-1.jpg";
import after1Img from "@/assets/images/after-1.jpg";
import blog1Img from "@/assets/images/blog_1.jpg";
import blog2Img from "@/assets/images/blog_2.jpg";
import blog3Img from "@/assets/images/blog_3.jpg";
import gallery1Img from "@/assets/images/gallery_1.jpg";
import gallery2Img from "@/assets/images/gallery_2.jpg";
import gallery3Img from "@/assets/images/gallery_3.jpg";
import gallery4Img from "@/assets/images/gallery_4.jpg";
import gallery5Img from "@/assets/images/gallery_5.jpg";
import gallery6Img from "@/assets/images/gallery_6.jpg";

const NAV_LINKS = ["Studio", "Projects", "Services", "Process", "Journal", "Contact"];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [sliderPosition, setSliderPosition] = useState(50);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [dark, setDark] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: "", phone: "", email: "", location: "", budget: "", message: "", serviceType: "",
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactDone, setContactDone] = useState(false);
  const [contactError, setContactError] = useState("");

  const handleContactSubmit = async () => {
    if (!contactForm.name.trim() || !contactForm.phone.trim()) {
      setContactError("Name and phone are required.");
      return;
    }
    setContactError("");
    setContactSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "contact", ...contactForm }),
      });
      if (!res.ok) throw new Error("Server error");
      setContactDone(true);
    } catch {
      setContactError("Something went wrong. Please try WhatsApp or call us directly.");
    } finally {
      setContactSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const projectFilters = ["All", "Residential", "Commercial", "Interior", "Villa", "Renovation"];
  
  const projects = [
    { id: 1, name: "Serene Villa, Cuddalore", type: "Residential", area: "4,200 sqft", year: "2023", img: p1Img },
    { id: 2, name: "The Olive Courtyard", type: "Commercial", area: "6,800 sqft", year: "2023", img: p2Img },
    { id: 3, name: "Coastal Retreat", type: "Villa", area: "3,500 sqft", year: "2022", img: p3Img },
    { id: 4, name: "Modern Family Home", type: "Residential", area: "2,800 sqft", year: "2022", img: p4Img },
  ];

  const filteredProjects = activeFilter === "All" ? projects : projects.filter(p => p.type === activeFilter || (p.type === "Residential" && activeFilter === "Villa"));

  const cursorStyle = {
    background: 'radial-gradient(600px circle at center, rgba(179, 139, 89, 0.05), transparent 40%)'
  };

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans overflow-x-hidden selection:bg-primary/30" style={{ scrollBehavior: 'smooth' }}>
      <div className="pointer-events-none fixed inset-0 z-0 hidden lg:block" style={cursorStyle} />

      {/* 1. Sticky Transparent Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3 px-4' : 'py-5'}`}>
        <div className={`mx-auto transition-all duration-500 flex items-center justify-between ${scrolled ? 'max-w-5xl bg-white/90 dark:bg-[#3d3a35]/90 backdrop-blur-xl shadow-lg shadow-stone-200/60 dark:shadow-stone-900/60 rounded-2xl px-6 py-3 border border-stone-100 dark:border-stone-700' : 'container px-6 md:px-12'}`}>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 z-50 group">
            {/* Architectural mark — two overlapping squares rotated */}
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
              <rect x="2" y="10" width="20" height="22" rx="3" fill={!scrolled && !mobileMenuOpen ? 'rgba(255,255,255,0.25)' : '#E8DFD4'} stroke={!scrolled && !mobileMenuOpen ? 'rgba(255,255,255,0.7)' : '#B38B59'} strokeWidth="1.5"/>
              <rect x="12" y="2" width="20" height="22" rx="3" fill={!scrolled && !mobileMenuOpen ? 'rgba(255,255,255,0.1)' : 'rgba(179,139,89,0.12)'} stroke={!scrolled && !mobileMenuOpen ? 'rgba(255,255,255,0.5)' : '#B38B59'} strokeWidth="1.5"/>
              <path d="M17 14 L22 8 L27 14" stroke={!scrolled && !mobileMenuOpen ? 'rgba(255,255,255,0.9)' : '#B38B59'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="flex flex-col leading-none">
              <span className={`text-base font-semibold tracking-wide transition-colors ${!scrolled && !mobileMenuOpen ? 'text-white' : 'text-foreground'}`} style={{ fontFamily: "'Poppins', sans-serif", letterSpacing: '0.02em' }}>
                Art Shade
              </span>
              <span className={`text-[10px] font-light tracking-[0.25em] uppercase transition-colors ${!scrolled && !mobileMenuOpen ? 'text-white/70' : 'text-primary'}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
                Architects
              </span>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                data-testid={`link-nav-${link.toLowerCase()}`}
                className={`text-[11px] tracking-widest uppercase px-4 py-2 rounded-xl transition-all duration-200 hover:bg-primary/10 hover:text-primary font-medium ${!scrolled ? 'text-white/80 hover:bg-white/15 hover:text-white' : 'text-foreground/70'}`}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Dark mode + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              data-testid="button-dark-mode-toggle"
              onClick={() => setDark(d => !d)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                !scrolled ? 'text-white/80 hover:bg-white/15 hover:text-white' : 'text-foreground/60 hover:bg-secondary hover:text-foreground'
              }`}
              aria-label="Toggle dark mode"
            >
              {dark ? <SunMedium size={18} /> : <Moon size={18} />}
            </button>
            <Button
              variant="outline"
              data-testid="button-nav-consultation"
              onClick={() => window.dispatchEvent(new Event("openQuoteWizard"))}
              className={`rounded-full border text-xs px-6 py-2.5 font-medium tracking-widest uppercase transition-all duration-300 ${
                !scrolled
                  ? 'border-white/50 text-white hover:bg-white hover:text-foreground bg-transparent'
                  : 'border-primary text-primary hover:bg-primary hover:text-white'
              }`}
            >
              Book Consultation
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden z-50 p-2 rounded-xl transition-colors hover:bg-white/10" data-testid="button-mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="text-foreground" size={22} /> : <Menu className={!scrolled ? 'text-white' : 'text-foreground'} size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-6 pb-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 text-2xl font-light">
              {NAV_LINKS.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="border-b border-border pb-4 hover:text-primary transition-colors">
                  {link}
                </a>
              ))}
            </nav>
            <Button onClick={() => window.dispatchEvent(new Event("openQuoteWizard"))} className="mt-8 rounded-2xl bg-primary text-white w-full py-6 uppercase tracking-widest text-sm">
              Book Consultation
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Hero Section */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            src={heroImg} alt="Modern Villa Exterior" className="w-full h-full object-cover" 
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-light text-white max-w-4xl leading-tight tracking-wide mb-6"
          >
            Designing Spaces That Inspire Everyday Living.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-white/70 text-lg md:text-xl font-light max-w-2xl mb-10 leading-relaxed"
          >
            Thoughtfully crafted architecture, timeless interiors, and innovative design solutions that balance beauty, functionality, and sustainability.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button data-testid="button-hero-view-projects" className="rounded-full bg-primary hover:bg-primary/90 text-white px-10 py-6 text-sm uppercase tracking-widest shadow-lg">
              View Projects
            </Button>
            <Button data-testid="button-hero-book-consultation" onClick={() => window.dispatchEvent(new Event("openQuoteWizard"))} variant="outline" className="rounded-full border-white/60 text-white hover:bg-white hover:text-foreground px-10 py-6 text-sm uppercase tracking-widest bg-white/10 backdrop-blur-sm">
              Book Consultation
            </Button>
          </motion.div>
        </div>

        {/* Floating Glass Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-10 left-0 right-0 z-10 hidden md:flex justify-center gap-6"
        >
          {["5.0 ⭐ Rating", "Residential", "Commercial", "Interior Design"].map((tag, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 text-sm tracking-wider rounded-2xl">
              {tag}
            </div>
          ))}
        </motion.div>
      </section>

      {/* 3. About Studio */}
      <section id="studio" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
              <img src={aboutImg} alt="Warm Concrete Interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-secondary -z-10 hidden md:block rounded-3xl" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="w-12 h-[1px] bg-primary mb-8" />
            <h2 className="text-3xl md:text-5xl font-light text-foreground mb-8 leading-tight">Architecture Rooted in Simplicity.</h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed font-light">
              Art Shade Architects believes every project should tell a story. Through thoughtful planning, elegant detailing, and modern architectural principles, we create spaces that enhance everyday life while reflecting each client's vision.
            </p>
            <p className="text-sm tracking-widest uppercase text-primary font-medium">Est. 2016</p>
          </motion.div>
        </div>
      </section>

      {/* 4. Studio Philosophy */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Our Philosophy</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Design", desc: "Every line is intentional. Form follows function, then transcends it.", img: philDesignImg },
              { title: "Light", desc: "We choreograph natural light as a primary material, not an afterthought.", img: philLightImg },
              { title: "Nature", desc: "We design in harmony with the landscape, not against it.", img: philNatureImg }
            ].map((pillar, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="bg-card border border-border/50 group overflow-hidden rounded-3xl shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img src={pillar.img} alt={pillar.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-medium mb-4">{pillar.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed">{pillar.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Statistics */}
      <section className="py-20 bg-[#2E2C29] text-white">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: "8+", label: "Years Experience" },
            { num: "200+", label: "Projects Designed" },
            { num: "44+", label: "Google Reviews" },
            { num: "100%", label: "Client Satisfaction" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <span className="text-4xl md:text-5xl font-light text-primary mb-2">{stat.num}</span>
              <span className="text-sm tracking-wider uppercase text-white/70">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Services */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-light mb-16 text-center">What We Do</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[
              { icon: Building2, title: "Architectural Design", desc: "Complete architectural solutions." },
              { icon: HomeIcon, title: "Interior Design", desc: "Bespoke interior experiences." },
              { icon: Layers, title: "3D Rendering", desc: "Photorealistic visualizations." },
              { icon: Map, title: "Planning", desc: "Comprehensive master planning." },
              { icon: HomeIcon, title: "Residential", desc: "Custom homes and villas." },
              { icon: Building2, title: "Commercial", desc: "Retail and office spaces." },
              { icon: Trees, title: "Resort Design", desc: "Hospitality architecture." },
              { icon: Hammer, title: "Renovation", desc: "Modernizing existing structures." },
              { icon: Leaf, title: "Landscape", desc: "Integration with nature." },
              { icon: Compass, title: "Site Planning", desc: "Optimizing land use." },
              { icon: Warehouse, title: "Engineering", desc: "Structural coordination." },
              { icon: ShieldCheck, title: "Supervision", desc: "Quality control on site." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="p-6 bg-card border border-border/50 hover:border-primary/50 hover:shadow-[0_10px_30px_rgba(179,139,89,0.1)] transition-all duration-300 group cursor-pointer rounded-2xl"
              >
                <service.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-4 stroke-[1.5]" />
                <h3 className="text-lg font-medium mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground font-light">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 & 8. Featured Projects */}
      <section id="projects" className="py-24 bg-secondary">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-4">Selected Work</h2>
              <div className="w-12 h-[1px] bg-primary" />
            </div>
            
            <div className="flex flex-wrap gap-4">
              {projectFilters.map(filter => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  data-testid={`filter-tab-${filter.toLowerCase()}`}
                  className={`text-sm tracking-wider uppercase pb-1 border-b transition-colors ${activeFilter === filter ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className={`group cursor-pointer ${i === 0 ? 'md:col-span-2' : ''}`}
                >
                  <div className={`relative overflow-hidden rounded-2xl ${i === 0 ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[4/3]'} bg-muted`}>
                    <img src={project.img} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <span className="text-sm uppercase tracking-wider font-medium text-black">View Project</span>
                        <ArrowRight className="w-4 h-4 text-black" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-medium mb-1">{project.name}</h3>
                      <p className="text-muted-foreground text-sm">{project.type} &bull; {project.area}</p>
                    </div>
                    <span className="text-sm text-primary font-medium">{project.year}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 9. Design Process */}
      <section id="process" className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Our Process</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto mb-6" />
            <p className="text-muted-foreground font-light max-w-2xl mx-auto">A structured approach to ensure transparency and excellence at every stage.</p>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-border/50 -translate-y-1/2 hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Consultation", desc: "Understanding your vision and site context." },
                { step: "02", title: "Concept Design", desc: "Translating ideas into spatial arrangements." },
                { step: "03", title: "Detailing", desc: "Material selection and technical drawings." },
                { step: "04", title: "Execution", desc: "On-site supervision and final handover." }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative bg-background border md:border-none border-border/50 p-6 md:p-0 z-10 text-center rounded-2xl md:rounded-none"
                >
                  <div className="w-12 h-12 rounded-full bg-white border border-primary flex items-center justify-center text-primary font-medium mx-auto mb-6 shadow-[0_0_15px_rgba(179,139,89,0.2)]">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-medium mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground font-light px-4">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Before & After Slider */}
      <section className="py-24 bg-[#2E2C29]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 text-white">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Transformations</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto mb-6" />
          </div>

          <div 
            className="relative w-full max-w-4xl mx-auto aspect-[4/3] md:aspect-[16/9] overflow-hidden cursor-ew-resize rounded-3xl touch-none shadow-2xl"
            onMouseMove={handleSliderMove}
            onTouchMove={handleSliderMove}
          >
            {/* After Image (Background) */}
            <div className="absolute inset-0">
              <img src={after1Img} alt="Modern Exterior" className="w-full h-full object-cover select-none pointer-events-none" />
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 text-xs uppercase tracking-wider">After</div>
            </div>
            
            {/* Before Image (Clipped) */}
            <div 
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img src={before1Img} alt="Old Exterior" className="w-full h-full object-cover select-none pointer-events-none" />
              <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 text-xs uppercase tracking-wider">Before</div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                <div className="w-1 h-4 border-l border-r border-black/30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Materials & Sustainability */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Sustainable by Design</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Sun, label: "Natural Lighting", desc: "Optimizing sun paths" },
              { icon: Wind, label: "Ventilation", desc: "Passive cooling systems" },
              { icon: Leaf, label: "Eco Materials", desc: "Locally sourced resources" },
              { icon: Zap, label: "Energy Efficiency", desc: "Low carbon footprint" },
              { icon: Droplets, label: "Rainwater Harvesting", desc: "Water conservation" },
              { icon: Lightbulb, label: "Sustainable Design", desc: "Future-proof spaces" },
              { icon: Trees, label: "Green Spaces", desc: "Biophilic integration" },
              { icon: ThermometerSun, label: "Passive Cooling", desc: "Thermal comfort" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-secondary/50 p-6 flex flex-col items-center text-center hover:bg-secondary transition-colors rounded-2xl"
              >
                <item.icon className="w-8 h-8 text-primary mb-4 stroke-[1.5]" />
                <h4 className="text-sm font-medium mb-2">{item.label}</h4>
                <p className="text-xs text-muted-foreground font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Meet The Architect */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <h2 className="text-3xl md:text-5xl font-light mb-2">Ar. Karthik Rajan</h2>
            <p className="text-primary tracking-widest uppercase text-sm mb-6">Founder & Principal Architect</p>
            <p className="text-muted-foreground font-light leading-relaxed mb-6">
              With over 8 years of experience in high-end residential and commercial architecture, Karthik believes that spaces shape human experiences. His approach focuses on creating calm, tactile environments using natural light and raw materials.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Award className="w-4 h-4 text-primary" />
                <span>B.Arch, COA Registered</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 aspect-[3/4] overflow-hidden bg-muted rounded-3xl shadow-xl"
          >
            <img src={architectImg} alt="Ar. Karthik Rajan" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* 13. Client Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Client Stories</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Our dream home came to life beautifully. Every detail was thoughtfully considered.", name: "R. Krishnamurthy", loc: "Cuddalore" },
              { text: "Excellent design quality and attention to detail. Highly recommend.", name: "S. Meenakshi", loc: "Pondicherry" },
              { text: "A wonderful experience from planning to execution. Professional and creative.", name: "M. Prakash", loc: "Chennai" }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-card border border-border/50 p-8 shadow-sm rounded-3xl"
              >
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-muted-foreground font-light italic mb-8">"{review.text}"</p>
                <div>
                  <p className="font-medium text-sm">{review.name}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{review.loc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Project Gallery - Masonry */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Gallery</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto" />
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {[gallery1Img, gallery2Img, gallery3Img, gallery4Img, gallery5Img, gallery6Img].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="break-inside-avoid relative group overflow-hidden cursor-pointer rounded-2xl"
                onClick={() => setLightboxImg(img)}
              >
                <img src={img} alt={`Gallery ${i}`} className="w-full object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setLightboxImg(null)}
            data-testid="lightbox-overlay"
          >
            <button className="absolute top-6 right-6 text-white hover:text-primary transition-colors" data-testid="button-close-lightbox">
              <X className="w-8 h-8" />
            </button>
            <img src={lightboxImg} alt="Lightbox" className="max-w-full max-h-[90vh] object-contain cursor-default" onClick={e => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 15. Awards & Recognition */}
      <section className="py-20 bg-background border-t border-border/50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-center md:text-left mb-6 md:mb-0 shrink-0">
              <h3 className="text-xl font-medium tracking-wide">Recognized Excellence</h3>
              <p className="text-sm font-light uppercase tracking-widest mt-1 text-muted-foreground">Awards & Media</p>
            </div>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              <div className="flex flex-col items-center">
                <span className="text-2xl font-serif font-bold tracking-tight">AD</span>
                <span className="text-[10px] uppercase tracking-widest mt-1">Top 50</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-serif italic tracking-tight">Vogue</span>
                <span className="text-[10px] uppercase tracking-widest mt-1">Featured</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-sans font-light tracking-tight border border-current px-2 py-0.5">COA</span>
                <span className="text-[10px] uppercase tracking-widest mt-1">Registered</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-serif tracking-tight">Awwwards</span>
                <span className="text-[10px] uppercase tracking-widest mt-1">Nominee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Blog / Journal */}
      <section id="journal" className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-4">Architecture Journal</h2>
              <div className="w-12 h-[1px] bg-primary" />
            </div>
            <Button variant="link" className="hidden md:flex uppercase tracking-widest text-xs text-primary hover:text-foreground">
              View All Articles <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: blog1Img, cat: "Architecture Tips", title: "Natural Light in Modern Homes" },
              { img: blog2Img, cat: "Interior Trends", title: "Top Interior Trends 2024" },
              { img: blog3Img, cat: "Home Planning", title: "Space Planning for Small Homes" }
            ].map((blog, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className="group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden mb-6 bg-muted rounded-2xl">
                  <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <p className="text-xs uppercase tracking-wider text-primary font-medium mb-3">{blog.cat}</p>
                <h3 className="text-xl font-medium mb-3 group-hover:text-primary transition-colors">{blog.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 17. FAQ */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Frequently Asked Questions</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto" />
          </div>

          <Accordion type="single" collapsible className="w-full bg-card px-6 rounded-2xl shadow-sm">
            {[
              { q: "How do I start a project with Art Shade Architects?", a: "The process begins with an initial consultation where we discuss your vision, requirements, and budget. Following this, we visit the site and prepare a preliminary concept design." },
              { q: "Do you provide interior design services?", a: "Yes, we provide comprehensive interior design services, ensuring the interior spaces align perfectly with the architectural vision." },
              { q: "Can you supervise the construction?", a: "Absolutely. We offer project supervision services to ensure the execution matches our design intent and quality standards." },
              { q: "Do you offer 3D visualizations?", a: "Yes, we create photorealistic 3D renderings to help you visualize the spaces before construction begins." },
              { q: "Do you help with building approvals?", a: "We provide all necessary architectural drawings required for local authority approvals and assist in the coordination process." },
              { q: "Can you renovate existing homes?", a: "Yes, we handle select renovation projects, breathing new life into older structures while respecting their original character." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/50">
                <AccordionTrigger className="text-left font-medium hover:text-primary transition-colors py-4">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-light leading-relaxed pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 18. Contact */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-widest text-primary font-medium mb-3">Get in Touch</p>
            <h2 className="text-3xl md:text-5xl font-light mb-4">Let's Build Something Beautiful</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
            {/* Left panel — dark premium */}
            <div
              className="lg:col-span-2 rounded-3xl p-8 md:p-10 flex flex-col justify-between min-h-[480px]"
              style={{ background: "linear-gradient(145deg, #2E2C29 0%, #3d3a35 100%)" }}
            >
              <div>
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-8" style={{ background: "rgba(179,139,89,0.2)" }}>
                  <svg width="20" height="20" viewBox="0 0 34 34" fill="none">
                    <rect x="2" y="10" width="20" height="22" rx="3" fill="rgba(255,255,255,0.15)" stroke="#B38B59" strokeWidth="1.5"/>
                    <rect x="12" y="2" width="20" height="22" rx="3" fill="rgba(255,255,255,0.08)" stroke="#B38B59" strokeWidth="1.5"/>
                    <path d="M17 14 L22 8 L27 14" stroke="#B38B59" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-light text-white mb-3">Art Shade Architects</h3>
                <p className="text-white/50 font-light text-sm leading-relaxed mb-10">
                  From the first sketch to the final handover — we are with you every step of the way.
                </p>

                <div className="space-y-6">
                  {[
                    { icon: MapPin, label: "Studio", value: "Sree Apartments, 6B, Pudupalayam Convent St, Cuddalore, TN 607001" },
                    { icon: Phone, label: "Call Us", value: "+91 99440 20004" },
                    { icon: Mail, label: "Email", value: "hello@artshade.in" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(179,139,89,0.15)" }}>
                        <Icon size={15} style={{ color: "#B38B59" }} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-white/40 mb-0.5">{label}</p>
                        <p className="text-white/80 text-sm font-light leading-snug">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className="mt-10 rounded-2xl overflow-hidden h-44">
                <iframe
                  title="Art Shade Architects Location"
                  src="https://www.google.com/maps?q=Pudupalayam+Cuddalore+Tamil+Nadu&output=embed"
                  className="w-full h-full"
                  style={{ border: 0, filter: "grayscale(0.4) contrast(1.1)" }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right panel — form */}
            <div className="lg:col-span-3 bg-card border border-border/40 rounded-3xl p-8 md:p-10 shadow-sm">
              {/* Quick-select service type */}
              <div className="mb-8">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">I'm interested in</p>
                <div className="flex flex-wrap gap-2" id="contact-service-selector">
                  {["Residential", "Commercial", "Interior", "Villa", "Renovation", "3D Design"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      data-testid={`button-contact-service-${s.toLowerCase()}`}
                      onClick={e => {
                        document.querySelectorAll("[data-service-btn]").forEach(el => {
                          (el as HTMLElement).style.background = "";
                          (el as HTMLElement).style.color = "";
                          (el as HTMLElement).style.borderColor = "rgba(210,205,200,0.5)";
                        });
                        (e.currentTarget as HTMLElement).style.background = "#B38B59";
                        (e.currentTarget as HTMLElement).style.color = "#fff";
                        (e.currentTarget as HTMLElement).style.borderColor = "#B38B59";
                      }}
                      data-service-btn="true"
                      className="px-4 py-2 rounded-full text-xs font-medium border transition-all duration-200"
                      style={{ borderColor: "rgba(210,205,200,0.5)", color: "#34302D" }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {contactDone ? (
                <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: "#B38B59" }}
                  >
                    <Check size={32} className="text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-light mb-2">Enquiry received!</h3>
                    <p className="text-sm text-muted-foreground font-light">We'll reach out within 24 hours. For faster response:</p>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href="https://wa.me/919944020004?text=Hello%20Art%20Shade%20Architects!%20I%20would%20like%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-medium"
                      style={{ background: "#25D366" }}
                    >
                      WhatsApp Us
                    </a>
                    <a
                      href="tel:+919944020004"
                      className="flex items-center gap-2 px-6 py-3 rounded-full border text-sm font-medium"
                      style={{ borderColor: "rgba(210,205,200,0.6)" }}
                    >
                      <Phone size={15} /> Call
                    </a>
                  </div>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={e => { e.preventDefault(); handleContactSubmit(); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="relative">
                      <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        data-testid="input-contact-name"
                        placeholder="Your full name"
                        value={contactForm.name}
                        onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))}
                        className="rounded-2xl border-border/50 focus-visible:ring-primary pl-10 py-5 h-auto text-sm bg-secondary/30"
                      />
                    </div>
                    <div className="relative">
                      <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        data-testid="input-contact-phone"
                        placeholder="+91 XXXXX XXXXX"
                        value={contactForm.phone}
                        onChange={e => setContactForm(f => ({ ...f, phone: e.target.value }))}
                        className="rounded-2xl border-border/50 focus-visible:ring-primary pl-10 py-5 h-auto text-sm bg-secondary/30"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      data-testid="input-contact-email"
                      type="email"
                      placeholder="your@email.com"
                      value={contactForm.email}
                      onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))}
                      className="rounded-2xl border-border/50 focus-visible:ring-primary pl-10 py-5 h-auto text-sm bg-secondary/30"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="relative">
                      <MapPin size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        data-testid="input-contact-location"
                        placeholder="Project location / city"
                        value={contactForm.location}
                        onChange={e => setContactForm(f => ({ ...f, location: e.target.value }))}
                        className="rounded-2xl border-border/50 focus-visible:ring-primary pl-10 py-5 h-auto text-sm bg-secondary/30"
                      />
                    </div>
                    <div className="relative">
                      <IndianRupee size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <select
                        data-testid="select-contact-budget"
                        value={contactForm.budget}
                        onChange={e => setContactForm(f => ({ ...f, budget: e.target.value }))}
                        className="w-full rounded-2xl border border-border/50 pl-10 pr-4 py-3.5 h-auto text-sm bg-secondary/30 appearance-none focus:outline-none focus:ring-2 focus:ring-primary/40 text-muted-foreground"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        <option value="">Budget range</option>
                        <option>Below ₹20 Lakhs</option>
                        <option>₹20 – ₹50 Lakhs</option>
                        <option>₹50L – ₹1 Crore</option>
                        <option>₹1 – ₹2 Crore</option>
                        <option>Above ₹2 Crore</option>
                      </select>
                    </div>
                  </div>

                  <div className="relative">
                    <MessageSquare size={15} className="absolute left-4 top-5 text-muted-foreground" />
                    <Textarea
                      data-testid="input-contact-message"
                      placeholder="Tell us about your vision — project size, style preferences, timeline..."
                      value={contactForm.message}
                      onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))}
                      className="rounded-2xl border-border/50 focus-visible:ring-primary pl-10 pt-4 min-h-[110px] text-sm bg-secondary/30 resize-none"
                    />
                  </div>

                  {contactError && (
                    <p className="text-sm text-red-500 font-light">{contactError}</p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Button
                      data-testid="button-contact-submit"
                      type="submit"
                      disabled={contactSubmitting}
                      className="flex-1 rounded-full bg-primary hover:bg-primary/90 text-white uppercase tracking-widest py-6 text-xs shadow-lg shadow-primary/20 disabled:opacity-60"
                    >
                      {contactSubmitting ? "Sending…" : "Send Enquiry"}
                    </Button>
                    <a
                      href="https://wa.me/919944020004?text=Hello%20Art%20Shade%20Architects!%20I%20would%20like%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="link-contact-whatsapp"
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border text-sm font-medium transition-colors hover:bg-[#25D366] hover:text-white hover:border-[#25D366]"
                      style={{ borderColor: "rgba(210,205,200,0.6)", color: "#34302D" }}
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current flex-shrink-0">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      WhatsApp
                    </a>
                    <a
                      href="tel:+919944020004"
                      data-testid="link-contact-call"
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
                      style={{ borderColor: "rgba(210,205,200,0.6)", color: "#34302D" }}
                    >
                      <Phone size={15} />
                      Call
                    </a>
                  </div>

                  <p className="text-xs text-center text-muted-foreground font-light pt-1">
                    We respond within 24 hours. Your details are kept confidential.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 19. Footer */}
      <footer className="bg-[#2E2C29] text-white pt-20 pb-10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-light mb-6">Art Shade Architects</h3>
              <p className="text-white/60 font-light max-w-sm mb-8">
                Designing spaces that inspire everyday living through thoughtful architecture and timeless interiors.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-sm hover:bg-primary hover:border-primary transition-colors">In</a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-sm hover:bg-primary hover:border-primary transition-colors">Fb</a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-sm hover:bg-primary hover:border-primary transition-colors">Pi</a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-medium mb-6">Studio</h4>
              <ul className="space-y-4 text-white/60 font-light">
                <li><a href="#projects" className="hover:text-primary transition-colors">Selected Work</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Expertise</a></li>
                <li><a href="#studio" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#journal" className="hover:text-primary transition-colors">Journal</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-medium mb-6">Contact</h4>
              <ul className="space-y-4 text-white/60 font-light">
                <li className="flex items-start gap-3">
                  <Map className="w-5 h-5 mt-1 shrink-0 text-primary" />
                  <span>Sree Apartments, 6B, Pudupalayam Convent St, Cuddalore, TN 607001</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 shrink-0 text-primary" />
                  <span>+91 99440 20004</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 shrink-0 text-primary" />
                  <span>hello@artshade.in</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40 font-light">
            <p>&copy; 2024 Art Shade Architects. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
