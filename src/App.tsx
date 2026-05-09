import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle,
  FileText,
  Gavel,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Phone,
  Scale,
  User,
  X,
  Award,
  BookOpen,
  ShieldAlert,
  Linkedin
} from 'lucide-react';
import { useState, useEffect } from 'react';

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50, damping: 20 } },
};

const STAGGER_CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Practice Areas', href: '#practice' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/30 selection:text-primary relative before:fixed before:inset-0 before:bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] before:opacity-[0.03] before:mix-blend-multiply before:pointer-events-none">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-700 ease-out ${
          isScrolled
            ? 'bg-background/70 backdrop-blur-lg border-b border-border py-5 shadow-sm'
            : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-[0.15em] font-serif uppercase text-primary leading-none mb-1">Anthony J. Brian</span>
              <span className="text-[10px] tracking-[0.2em] uppercase opacity-50 text-muted-foreground">Attorney</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12">
            <ul className="flex items-center gap-10 text-[11px] uppercase tracking-wider font-medium opacity-70 text-primary">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-accent hover:opacity-100 transition-colors duration-300 relative after:absolute after:bottom-0 after:-left-1 after:h-[1px] after:w-0 after:bg-accent hover:after:w-[calc(100%+8px)] after:transition-all after:duration-500 after:ease-out pb-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="px-6 py-3 border border-border text-primary text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary hover:text-white hover:border-primary transition-all duration-500 ease-out"
            >
              Book Consultation
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-primary p-2 -mr-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background flex flex-col pt-24 px-6 pb-12"
          >
            <button
              className="absolute top-6 right-6 p-2 text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8 stroke-[1.5]" />
            </button>
            <nav className="flex flex-col gap-8 text-center mt-12 mb-auto text-primary">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-3xl font-serif text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-primary text-primary-foreground py-4 text-sm font-semibold tracking-widest text-center uppercase rounded-[2px]"
            >
              Book Consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="home" className="pt-40 pb-16 md:pt-48 lg:pt-[220px] lg:pb-24 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-accent/5 to-transparent rounded-full blur-[120px] pointer-events-none -z-10"></div>
          <div className="max-w-[1400px] mx-auto px-8 md:px-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-16">
              <motion.div
                initial="hidden"
                animate="show"
                variants={STAGGER_CONTAINER_VARIANTS}
                className="w-full md:w-[50%] lg:w-[45%] max-w-xl flex flex-col items-center md:items-start text-center md:text-left"
              >
                <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="mb-8">
                  <span className="text-primary text-[10px] font-bold tracking-[0.4em] uppercase block">
                    Strategic Legal Counsel
                  </span>
                </motion.div>
                <motion.h2 
                  variants={FADE_UP_ANIMATION_VARIANTS}
                  className="text-[clamp(2.5rem,5vw,3.5rem)] leading-[1.15] md:leading-[1.1] font-serif font-light mb-6 italic tracking-tight w-full"
                >
                  Protecting Interests<span className="text-accent">.</span><br />
                  <span className="not-italic font-normal">Resolving Disputes<span className="text-accent">.</span></span><br />
                  <span className="text-accent">Delivering Results.</span>
                </motion.h2>
                <motion.p 
                  variants={FADE_UP_ANIMATION_VARIANTS}
                  className="text-[15px] md:text-base text-muted-foreground/80 leading-[1.8] font-light mb-8 lg:mb-10 max-w-[420px] mx-auto md:mx-0"
                >
                  Commercial lawyer specializing in contracts, compliance, and business disputes. Providing precise clarity in complex legal environments.
                </motion.p>
                <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start w-full">
                  <a
                    href="#contact"
                    className="bg-primary text-white px-9 py-4 text-[10px] font-bold tracking-[0.2em] uppercase shadow-lg shadow-primary/10 hover:shadow-xl hover:shadow-primary/20 hover:bg-primary/95 transition-all duration-500 ease-out text-center"
                  >
                    Book Consultation
                  </a>
                  <a
                    href="#about"
                    className="text-primary px-6 py-4 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-3 group"
                  >
                    View Experience
                    <span className="w-8 h-[1px] bg-border group-hover:bg-primary transition-colors duration-500 relative before:absolute before:right-0 before:-top-[3px] before:w-[6px] before:h-[1px] before:bg-border group-hover:before:bg-primary before:rotate-45 before:transition-colors before:duration-500 after:absolute after:right-0 after:top-[3px] after:w-[6px] after:h-[1px] after:bg-border group-hover:after:bg-primary after:-rotate-45 after:transition-colors after:duration-500"></span>
                  </a>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, filter: 'blur(10px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                className="relative w-full max-w-[440px] md:max-w-none md:w-[45%] lg:w-[45%] mx-auto md:mx-0"
              >
                <div className="aspect-[3.5/4] md:aspect-[3.5/4] relative rounded-none overflow-hidden bg-[#F2F0EC] border border-border shadow-2xl scale-95 origin-bottom">
                    {/* Updated portrait styling with slightly zoomed-out and softer crop */}
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Anthony J. Brian Portrait"
                    className="object-cover w-full h-full object-[center_15%] saturate-[0.8] contrast-[1.0] scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none mix-blend-multiply"></div>
                  <div className="absolute inset-0 border-[0.5px] border-white/20 shadow-[inset_0_0_40px_rgba(0,0,0,0.03)] pointer-events-none"></div>
                </div>
                {/* Decorative element */}
                <div className="absolute top-1/2 -right-8 w-px h-32 bg-border"></div>
                <div className="absolute -bottom-8 -left-8 w-48 h-48 border-[0.5px] border-accent/30 -z-10 bg-transparent"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Credibility Strip */}
        <section className="pb-16 pt-8">
          <div className="max-w-[1400px] mx-auto px-8 md:px-16">
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={STAGGER_CONTAINER_VARIANTS}
              className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 border-t border-border pt-12"
            >
              {[
                { value: "23", label: "Years Specialization" },
                { value: "Family", label: "Law Services" },
                { value: "Litigation", label: "Expertise" },
                { value: "Real Estate", label: "Services" }
              ].map((stat, idx) => (
                <motion.div key={idx} variants={FADE_UP_ANIMATION_VARIANTS} className="flex flex-col gap-2 text-center md:text-left group cursor-default">
                  <p className="text-3xl md:text-4xl font-serif font-light text-primary group-hover:text-accent transition-colors duration-700">{stat.value}</p>
                  <p className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-[0.25em]">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 md:py-32 bg-white/30 border-t border-border">
          <div className="max-w-[1400px] mx-auto px-8 md:px-16">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="order-2 lg:order-1 relative"
              >
                <div className="aspect-[4/5] max-w-lg mx-auto lg:my-0 lg:max-w-none relative rounded-none overflow-hidden group border border-border">
                  <img
                    src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Courthouse Architecture"
                    className="object-cover w-full h-full grayscale opacity-80 group-hover:grayscale-[50%] group-hover:opacity-100 transition-all duration-1000 ease-out scale-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/5 pointer-events-none mix-blend-multiply"></div>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                variants={STAGGER_CONTAINER_VARIANTS}
                className="order-1 lg:order-2"
              >
                <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="flex items-center gap-4 mb-8">
                   <div className="h-px w-8 bg-accent"></div>
                  <span className="text-primary text-[10px] font-bold tracking-[0.4em] uppercase block">
                    The Practice
                  </span>
                </motion.div>
                <motion.h3 
                  variants={FADE_UP_ANIMATION_VARIANTS}
                  className="text-4xl sm:text-5xl md:text-[56px] font-serif leading-[1.1] font-light text-primary mb-8 italic tracking-tight"
                >
                  Practical Solutions.<br />
                  <span className="not-italic font-normal">Strategic Thinking.</span><br />
                  <span className="text-accent">Client Focused.</span>
                </motion.h3>
                <motion.p variants={FADE_UP_ANIMATION_VARIANTS} className="text-[15px] md:text-base text-muted-foreground/80 leading-[1.8] font-light mb-12 max-w-[480px]">
                  With over two decades of legal authority, I provide strategic legal representation emphasizing professionalism, meticulous preparation, and practical outcomes across family, litigation, and real estate landscapes.
                </motion.p>

                <div className="flex flex-col gap-8">
                  {[
                    { title: "Professional Associations", desc: "Ackley Kopecky & Longer, L.L.P Attorneys at Law" },
                    { title: "Court Jurisdiction & Services", desc: "Family Law, Litigation, Real Estate Services" },
                    { title: "Legal Philosophy", desc: "Strategic Representation & Precise Defense" }
                  ].map((item, idx) => (
                     <motion.div key={idx} variants={FADE_UP_ANIMATION_VARIANTS} className="flex flex-col">
                       <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-primary mb-2 opacity-60">{item.title}</h4>
                       <p className="text-primary/90 font-serif text-lg">{item.desc}</p>
                     </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Practice Areas */}
        <section id="practice" className="py-24 md:py-32 bg-background border-t border-border">
           <div className="max-w-[1400px] mx-auto px-8 md:px-16">
             <motion.div 
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                variants={STAGGER_CONTAINER_VARIANTS}
                className="flex flex-col md:flex-row items-start md:items-center justify-between mb-20"
             >
                <motion.h3 variants={FADE_UP_ANIMATION_VARIANTS} className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary whitespace-nowrap">
                  Specialized Practice Areas
                </motion.h3>
                <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="h-[1px] w-full md:flex-1 md:ml-12 mt-6 md:mt-0 bg-border"></motion.div>
             </motion.div>

              <motion.div 
               initial="hidden"
               whileInView="show"
               viewport={{ once: true, margin: "-50px" }}
               variants={STAGGER_CONTAINER_VARIANTS}
               className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
             >
                {[
                  { title: "Family Law", desc: "Dedicated representation in divorce, child custody, asset division, and complex familial legal matters with discretion and care." },
                  { title: "Litigation & Disputes", desc: "Aggressive defense and strategic prosecution in high-stakes civil adversarial proceedings and structured settlements." },
                  { title: "Real Estate Services", desc: "Premium legal support for property transactions, diligence, acquisitions, and commercial lease enforcement." },
                ].map((service, idx) => (
                  <motion.div
                    key={idx}
                    variants={FADE_UP_ANIMATION_VARIANTS}
                    className="group cursor-pointer flex flex-col pt-6 border-t-[0.5px] border-border/50 hover:border-accent transition-colors duration-500"
                  >
                    <h4 className="font-serif text-[28px] leading-[1.2] font-light mb-4 text-primary group-hover:text-accent transition-colors duration-500">{service.title}</h4>
                    <p className="text-[14px] font-light text-muted-foreground/80 leading-[1.7] max-w-[90%]">{service.desc}</p>
                  </motion.div>
                ))}
             </motion.div>
           </div>
        </section>

        {/* Professional Affiliation and Credentials */}
        <section className="py-24 md:py-32 bg-white/40 border-t border-border">
          <div className="max-w-[1400px] mx-auto px-8 md:px-16 grid lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div 
               initial="hidden"
               whileInView="show"
               viewport={{ once: true, margin: "-50px" }}
               variants={STAGGER_CONTAINER_VARIANTS}
             >
               <motion.h3 variants={FADE_UP_ANIMATION_VARIANTS} className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-8">
                 Professional Affiliation
               </motion.h3>
               <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="group border border-border bg-white/50 p-12 hover:border-accent/50 transition-colors duration-500 rounded-sm">
                 <h4 className="font-serif text-[32px] font-light text-primary mb-6">Dunham & Jones</h4>
                 <div className="flex flex-col gap-2 text-muted-foreground/80 font-light text-[15px] leading-[1.8]">
                   <p>6060 N Central Expy #888</p>
                   <p>Dallas, TX 75206</p>
                   <p className="mt-4 pt-4 border-t border-border/50">Attorneys at Law</p>
                 </div>
               </motion.div>
             </motion.div>

             <motion.div 
               initial="hidden"
               whileInView="show"
               viewport={{ once: true, margin: "-50px" }}
               variants={STAGGER_CONTAINER_VARIANTS}
             >
               <motion.h3 variants={FADE_UP_ANIMATION_VARIANTS} className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-8">
                 Official Credentials
               </motion.h3>
               <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="group border border-border bg-white/50 p-12 hover:border-accent/50 transition-colors duration-500 rounded-sm h-full flex flex-col justify-center relative overflow-hidden">
                 <div className="absolute top-12 right-12 w-24 h-24 border border-accent/20 rounded-full flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity duration-500">
                    <span className="text-[8px] uppercase tracking-widest text-accent text-center w-min leading-tight rotate-[15deg]">Official Seal</span>
                 </div>
                 <h4 className="font-serif text-[24px] font-light text-primary mb-2">Verified Documentation</h4>
                 <p className="text-[13px] font-bold tracking-[0.2em] uppercase text-muted-foreground/60 mb-8 mt-2">Registration No. [ ■■■■-■■■■ ]</p>
                 <div className="h-[1px] w-12 bg-accent/40 mb-8"></div>
                 <p className="text-muted-foreground/80 font-light text-[15px] leading-[1.8] max-w-[280px]">
                   Licensed jurisdiction and official verification documentation available upon formal request.
                 </p>
               </motion.div>
             </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 md:py-32 bg-white/30 border-t border-border">
          <div className="max-w-[1400px] mx-auto px-8 md:px-16">
            <motion.div 
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                variants={STAGGER_CONTAINER_VARIANTS}
                className="flex flex-col md:flex-row items-start md:items-center justify-between mb-20"
             >
                <div className="h-[1px] w-full md:flex-1 md:mr-12 mb-6 md:mb-0 bg-border"></div>
                <motion.h3 variants={FADE_UP_ANIMATION_VARIANTS} className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary whitespace-nowrap">
                  Client Sentiments
                </motion.h3>
             </motion.div>

             <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
               {[
                 { quote: "Clear, responsive, and highly strategic. A trusted advisor for our business operations.", author: "CEO, Fintech Company" },
                 { quote: "Professional, thorough, and excellent at what he does. Highly recommended for corporate matters.", author: "Managing Director, Real Estate Firm" },
                 { quote: "Very reliable and delivers practical solutions that drive results and prevent issues down the line.", author: "Business Owner" }
               ].map((testimonial, idx) => (
                 <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15, duration: 1, ease: "easeOut" }}
                    className="flex flex-col text-center"
                 >
                   <div className="w-[1px] h-12 bg-accent/40 mx-auto mb-8"></div>
                   <p className="text-primary/80 font-light leading-[1.8] relative z-10 text-[17px] mb-8 font-serif italic">
                     "{testimonial.quote}"
                   </p>
                   <p className="text-[9px] font-bold tracking-[0.3em] uppercase text-primary/50 mt-auto">{testimonial.author}</p>
                 </motion.div>
               ))}
             </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-primary text-white border-t border-border">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-start">
            <div className="max-w-md">
              <span className="text-accent text-[10px] font-bold tracking-[0.4em] uppercase block mb-8">
                Consultation
              </span>
              <h3 className="text-4xl md:text-5xl lg:text-[56px] font-serif font-light mb-8 leading-[1.1] italic tracking-tight">
                Let's Discuss<br className="hidden md:block"/> <span className="not-italic font-normal">Your Needs.</span>
              </h3>
              <p className="text-white/60 font-light leading-[1.8] mb-12 max-w-[420px] text-[15px]">
                Schedule a consultation to discuss your specific situation and find clarity moving forward in a private, dedicated setting.
              </p>
              <a
                href="https://outlook.live.com/mail/0/deeplink/compose?to=attorney.brian.law@outlook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-white text-primary px-9 py-4 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-accent hover:text-primary transition-all duration-500 ease-out shadow-lg"
              >
                Request a Meeting
              </a>
            </div>

            <div className="grid sm:grid-cols-2 gap-12 lg:ml-auto pt-10 lg:pt-0">
              <div className="flex flex-col gap-12">
                <div>
                  <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/40 mb-3">Email</h4>
                  <a 
                    href="https://outlook.live.com/mail/0/deeplink/compose?to=attorney.brian.law@outlook.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 font-serif text-[19px] tracking-wide inline-block relative transition-all duration-500 ease-out hover:text-accent hover:opacity-100 after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-accent/80 after:transition-all after:duration-500 after:ease-out pb-2"
                    aria-label="Email Anthony J. Brian"
                  >
                    attorney.brian.law@outlook.com
                  </a>
                </div>
                <div>
                  <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/40 mb-3">Phone</h4>
                  <a 
                    href="sms:+13194877936" 
                    className="text-white/90 font-serif text-[19px] tracking-wide inline-block relative transition-all duration-500 ease-out hover:text-accent hover:opacity-100 after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-accent/80 after:transition-all after:duration-500 after:ease-out pb-2"
                    aria-label="Message or Call Anthony J. Brian"
                  >
                    +1 319-487-7936
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-12">
                 <div>
                  <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/40 mb-3">Location</h4>
                  <address className="text-white/70 font-sans font-light text-[14px] not-italic leading-[1.8]">
                    4056 Glass Rd NE,<br />
                    Cedar Rapids, IA 52402
                  </address>
                </div>
                <div>
                  <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-white/40 mb-3">Network</h4>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/70 font-sans font-light text-[14px] hover:text-accent transition-colors duration-300">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-bold uppercase tracking-[0.25em] text-white/40">
            <p>&copy; {new Date().getFullYear()} Anthony J. Brian. All Rights Reserved.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
