import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Users,
  Activity,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
  MapPin,
  Star
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Shield className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-brand-dark">vacksin</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {['Home', 'About', 'Service', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <button className="bg-brand-dark text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-all active:scale-95">
            <PhoneCall className="w-4 h-4" />
            Call Center
          </button>
        </div>

        <button className="md:hidden text-brand-dark" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 md:hidden flex flex-col gap-4"
          >
            {['Home', 'About', 'Service', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-medium text-slate-600" onClick={() => setIsMobileMenuOpen(false)}>
                {item}
              </a>
            ))}
            <button className="bg-brand-dark text-white px-6 py-3 rounded-xl font-bold w-full">
              Call Center
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-blue-100 rounded-full blur-3xl opacity-30 -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 px-4 py-1.5 rounded-full mb-6">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-wider">✨ don't repeat, let get vaccinated</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-brand-dark leading-[1.1] mb-6">
            With Vaccination <br />
            <span className="text-brand-blue">We Can End This</span> <br />
            Pandemic
          </h1>
          <p className="text-slate-500 text-lg max-w-md mb-10 leading-relaxed">
            With vaccination, we can reduce the number of cases of Covid-19 transmission, and can create herd immunity.
          </p>
          <button className="bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold shadow-2xl shadow-slate-300 hover:bg-slate-800 transition-all active:scale-95">
            Make Appointment
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden border-[12px] border-white shadow-2xl">
            <img
              src="https://picsum.photos/seed/nurse-vacksin/800/1000"
              alt="Healthcare Professional"
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating Cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-12 bottom-20 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-50"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <img key={i} src={`https://i.pravatar.cc/40?img=${i+10}`} className="w-8 h-8 rounded-full border-2 border-white" alt="user" />
              ))}
            </div>
            <div>
              <p className="text-xs font-bold text-brand-dark">125k+</p>
              <p className="text-[10px] text-slate-400">Patient Recover</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-8 top-1/4 z-20 bg-white p-5 rounded-2xl shadow-xl max-w-[200px] border border-slate-50"
          >
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-orange-400 text-orange-400" />)}
            </div>
            <p className="text-[10px] text-slate-600 italic leading-relaxed">
              "after being vaccinated my body feels healthier and does not easily get infected"
            </p>
            <div className="flex items-center gap-2 mt-3">
              <img src="https://i.pravatar.cc/30?img=5" className="w-6 h-6 rounded-full" alt="avatar" />
              <p className="text-[10px] font-bold">Nicholas Kitchen</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Partners = () => {
  const partners = ['SINOVAC', 'AstraZeneca', 'Pfizer', 'moderna'];
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 border-y border-slate-100">
      <div className="flex flex-wrap justify-center md:justify-between items-center gap-12 opacity-40 grayscale">
        {partners.map(name => (
          <span key={name} className="text-3xl font-black tracking-tighter text-slate-800">{name}</span>
        ))}
      </div>
    </div>
  );
};

const Features = () => {
  const cards = [
    {
      title: "Build immunity against viruses",
      desc: "Amet mollit anim non des do omet. Ultimes est eit stiqua dolor deu orim arim mollit.",
      icon: <Shield className="w-6 h-6" />,
      active: true
    },
    {
      title: "Build herd immunity",
      desc: "Amet mollit anim non des do omet. Ultimes est eit stiqua dolor deu orim arim mollit.",
      icon: <Users className="w-6 h-6" />,
      active: false
    },
    {
      title: "Lower levels of virus exposure",
      desc: "Amet mollit anim non des do omet. Ultimes est eit stiqua dolor deu orim arim mollit.",
      icon: <Activity className="w-6 h-6" />,
      active: false
    }
  ];

  return (
    <section id="service" className="py-24 max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-12 mb-16 items-end">
        <div>
          <h2 className="text-4xl font-extrabold text-brand-dark mb-4">Why do you have to <br /> vaccinate?</h2>
        </div>
        <p className="text-slate-500 max-w-md">
          There are three important reasons why you should vaccinate, which we describe as follows. Ooue augus qurus eet eget interdum dignisism condimenium inistation.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className={`p-10 rounded-[40px] transition-all ${card.active ? 'bg-brand-blue text-white shadow-2xl shadow-blue-200' : 'bg-white border border-slate-100 hover:border-brand-blue/30 shadow-sm'}`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${card.active ? 'bg-white/20' : 'bg-blue-50 text-brand-blue'}`}>
              {card.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{card.title}</h3>
            <p className={`text-sm leading-relaxed mb-8 ${card.active ? 'text-blue-50' : 'text-slate-500'}`}>
              {card.desc}
            </p>
            <button className={`flex items-center gap-2 text-sm font-bold group ${card.active ? 'text-white' : 'text-brand-blue'}`}>
              Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ClinicalInfo = () => {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="relative z-10 rounded-[40px] overflow-hidden border-[12px] border-white shadow-2xl">
            <img
              src="https://picsum.photos/seed/vaccine-vial/800/800"
              alt="Vaccine Vial"
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-brand-blue rounded-3xl -z-10" />

          <div className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white p-4 rounded-2xl shadow-xl z-20 flex flex-col items-center gap-1">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-orange-400 text-orange-400" />)}
            </div>
            <p className="text-[10px] font-bold text-slate-400 mt-1">Sinovac Vaccine</p>
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-extrabold text-brand-dark mb-6 leading-tight">
            We provide vaccines that <br /> have been clinically tested
          </h2>
          <p className="text-slate-500 mb-10 leading-relaxed">
            Don't be afraid to get vaccinated, because we have tested the vaccine in stages and in detail.
          </p>

          <div className="grid grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex-shrink-0 flex items-center justify-center text-brand-blue">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Vaccines that have been tested by several experimental severals</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex-shrink-0 flex items-center justify-center text-brand-blue">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Vaccine that has been tested in a lab step by step and in detail</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StatsBanner = () => {
  const stats = [
    { label: "Patient Recover", value: "125k" },
    { label: "Patient Under Treatment", value: "92k" },
    { label: "Patient Quarantine", value: "25k" },
    { label: "Hospital Active", value: "12" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 -mb-24 relative z-20">
      <div className="bg-brand-blue rounded-[40px] p-12 md:p-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-white shadow-2xl shadow-blue-300">
        <div className="col-span-full text-center mb-4">
          <h3 className="text-xl font-bold opacity-90">The following is the latest data related to Covid-19</h3>
        </div>
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <p className="text-4xl md:text-5xl font-extrabold mb-2">{stat.value}</p>
            <p className="text-xs font-medium opacity-70 uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const MapSection = () => {
  return (
    <section className="pt-48 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-brand-dark mb-4">Covid-19 distribution map</h2>
        <p className="text-slate-500 mb-16">Below is a map of the distribution of Covid-19 cases</p>

        <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-slate-50 aspect-video relative group">
          <img
            src="https://picsum.photos/seed/vacksin-map/1600/900"
            alt="Distribution Map"
            className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-blue/10 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl animate-pulse">
              <MapPin className="text-brand-blue w-8 h-8" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                <Shield className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">vacksin</span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Our goal is to help the community to be healthy and protected from viruses by providing high quality vaccines.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center gap-3"><PhoneCall className="w-4 h-4" /> +1 234 567 890</li>
              <li className="flex items-center gap-3"><MapPin className="w-4 h-4" /> 123 Health St, Medical City</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          © 2026 Vacksin. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-blue selection:text-white">
      <Navbar />
      <Hero />
      <Partners />
      <Features />
      <ClinicalInfo />
      <StatsBanner />
      <MapSection />
      <Footer />
    </div>
  );
}
