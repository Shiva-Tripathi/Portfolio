import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Layers, 
  Cpu, 
  Zap,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { useState, useEffect } from 'react';
import profileImg from './profile.png';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter text-white"
        >
          ST<span className="text-orange-500">.</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-900 border-b border-zinc-800"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-gray-400 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Background Glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-4 block">Data Scientist & ML Engineer</span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-6 leading-[0.9]">
              Shiva <br />
              <span className="text-zinc-500 italic">Tripathi</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-md mb-8 leading-relaxed">
              B.Tech CSE graduate specialized in Machine Learning, NLP, and RAG. Turning complex data into intelligent solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-zinc-200 transition-all flex items-center gap-2">
                View Work <ChevronRight size={18} />
              </a>
              <a href="https://drive.google.com/file/d/1XJz8JqaCX9-2836KP2xDI0wOPWOfPRgw/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="border border-zinc-800 text-white px-8 py-4 rounded-full font-semibold hover:bg-zinc-900 transition-all flex items-center gap-2">
                Download CV <Layers size={18} className="text-orange-500" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="hidden md:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="aspect-square rounded-full overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-800 relative group"
          >
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(249,115,22,0.1),transparent)]" />
             <div className="absolute inset-0 flex items-center justify-center">
                <img 
                  src={profileImg} 
                  alt="Shiva Tripathi" 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Lumina: AI Document Assistant",
      category: "LLM & RAG",
      description: "Built a RAG pipeline using LangChain and Mistral AI for real-time natural language querying over PDFs with <0.9s latency.",
      gradient: "from-blue-600/20 to-purple-600/20",
      link: "https://lumina-docs.streamlit.app/",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "ChurnScope: ML Prediction",
      category: "Predictive Analytics",
      description: "Customer churn prediction system achieving 96.8% accuracy using XGBoost and fine-tuned GridSearchCV.",
      gradient: "from-orange-600/20 to-red-600/20",
      link: "https://churn-scope.streamlit.app/",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "CineMatch: Recommendation",
      category: "NLP & FastAPI",
      description: "Content-based movie engine for 45,000+ titles using TF-IDF vectorization and FastAPI backend.",
      gradient: "from-emerald-600/20 to-teal-600/20",
      link: "https://cine-recommender.streamlit.app/",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Email Spam Detector",
      category: "GRU & TensorFlow",
      description: "A deep learning model using Gated Recurrent Units to classify emails as spam or ham with high confidence.",
      gradient: "from-red-600/20 to-orange-600/20",
      link: "https://email-spam-detector-gru.streamlit.app/",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Delivery Time Predictor",
      category: "Random Forest",
      description: "Predictive system estimating food delivery times based on real-world factors like traffic, weather, and distance.",
      gradient: "from-blue-600/20 to-emerald-600/20",
      link: "https://delivery-time-prediction-mod.streamlit.app/",
      image: "https://images.unsplash.com/photo-1585759071429-1646f76ab8c7?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="projects" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-zinc-500 font-mono text-sm tracking-widest uppercase mb-4 block">Portfolio</span>
            <h2 className="text-4xl font-bold text-white tracking-tight">Featured Projects</h2>
          </div>
          <p className="text-zinc-500 hidden md:block max-w-[200px] text-right">Selected ML & Data Science works.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.a
              key={i}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer block"
            >
              <div className={`aspect-[4/5] rounded-3xl bg-zinc-900 border border-zinc-800 overflow-hidden relative mb-6 transition-transform duration-500 group-hover:scale-[1.02]`}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-opacity duration-500 opacity-30 group-hover:opacity-60`} />
                
                <div className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <ExternalLink size={20} className="text-black" />
                </div>
              </div>
              <span className="text-zinc-500 text-sm font-medium mb-2 block">{project.category}</span>
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{project.description}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: "Python / SQL", icon: <Code2 /> },
    { name: "TensorFlow / Keras", icon: <Cpu /> },
    { name: "LangChain / RAG", icon: <Layers /> },
    { name: "Scikit-Learn", icon: <Zap /> },
    { name: "XGBoost", icon: <Code2 /> },
    { name: "FastAPI / Streamlit", icon: <Zap /> },
  ];

  return (
    <section id="skills" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-zinc-500 font-mono text-sm tracking-widest uppercase mb-4 block">Tech Stack</span>
          <h2 className="text-4xl font-bold text-white tracking-tight">Tools of the Trade</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center gap-6 hover:border-zinc-700 transition-colors"
            >
              <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center text-orange-500">
                {skill.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[160px]" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-10 tracking-tighter">
          Ready to start a <br />
          <span className="text-zinc-500 italic">new journey?</span>
        </h2>
        <p className="text-zinc-400 text-lg mb-12 max-w-xl mx-auto">
          Currently accepting new projects and opportunities. Whether you have a question or just want to say hi, my inbox is always open.
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a href="mailto:shivatripathi8978@gmail.com" className="bg-orange-500 text-black px-10 py-5 rounded-full font-bold flex items-center gap-3 hover:bg-orange-400 transition-all w-full md:w-auto justify-center">
            <Mail size={20} /> Get In Touch
          </a>
          <div className="flex gap-4">
            <a href="https://github.com/Shiva-Tripathi" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center text-white hover:bg-zinc-900 transition-all">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/shiva--tripathi" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center text-white hover:bg-zinc-900 transition-all">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-black border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-zinc-500 text-sm">© 2025 Shiva Tripathi Built with precision.</p>
        <div className="flex gap-8 text-zinc-500 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="https://drive.google.com/file/d/1XJz8JqaCX9-2836KP2xDI0wOPWOfPRgw/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Resume</a>
        </div>
      </div>
    </footer>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-orange-500 pointer-events-none z-[9999] hidden md:block"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isPointer ? 1.5 : 1,
        backgroundColor: isPointer ? 'rgba(249, 115, 22, 0.1)' : 'transparent',
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
    />
  );
};

const GridBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
    style={{
      backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
      backgroundSize: '40px 40px'
    }}
  />
);

const About = () => {
  return (
    <section id="about" className="py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-zinc-500 font-mono text-sm tracking-widest uppercase mb-4 block">About Me</span>
          <h2 className="text-4xl font-bold text-white tracking-tight">Digital Craftsman</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Bio */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            className="md:col-span-2 p-10 bg-zinc-900 border border-zinc-800 rounded-3xl"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Experience & Summary</h3>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              B.Tech CSE graduate skilled in Machine Learning, Deep Learning, and Generative AI, with experience in data preprocessing, feature engineering, statistical testing, and end-to-end deployment. 
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed">
              I am seeking an entry-level Data Scientist or ML Engineer role to apply my analytical expertise and build robust AI systems that solve real-world problems.
            </p>
          </motion.div>

          {/* Location/Time */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-10 bg-zinc-900 border border-zinc-800 rounded-3xl flex flex-col justify-between"
          >
            <div>
              <h3 className="text-zinc-500 text-sm font-mono uppercase mb-4 tracking-wider">Location</h3>
              <p className="text-xl text-white font-semibold">Bengaluru, KA</p>
            </div>
            <div className="mt-8">
              <h3 className="text-zinc-500 text-sm font-mono uppercase mb-4 tracking-wider">Timezone</h3>
              <p className="text-3xl text-orange-500 font-mono">IST (GMT+5:30)</p>
            </div>
          </motion.div>

          {/* Learning/Stats */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-10 bg-zinc-900 border border-zinc-800 rounded-3xl"
          >
            <h3 className="text-zinc-500 text-sm font-mono uppercase mb-4 tracking-wider">Expertise</h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-zinc-800 rounded-full text-xs font-semibold text-zinc-300 border border-zinc-700 uppercase tracking-tighter">ML</span>
              <span className="px-4 py-2 bg-zinc-800 rounded-full text-xs font-semibold text-zinc-300 border border-zinc-700 uppercase tracking-tighter">NLP</span>
              <span className="px-4 py-2 bg-zinc-800 rounded-full text-xs font-semibold text-zinc-300 border border-zinc-700 uppercase tracking-tighter">LLM & RAG</span>
            </div>
          </motion.div>

          {/* Connect/Social Large */}
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 p-10 bg-gradient-to-br from-zinc-800 to-black border border-zinc-700 rounded-3xl flex items-center justify-between group overflow-hidden relative"
          >
            <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-4">Let's build something <br />extraordinary together.</h3>
                <a href="#contact" className="inline-flex items-center gap-2 text-white font-semibold hover:gap-4 transition-all uppercase tracking-widest text-sm">
                  Start a project <ChevronRight className="text-orange-500" />
                </a>
            </div>
            <div className="flex gap-4 relative z-10">
               <a href="https://github.com/Shiva-Tripathi" target="_blank" rel="noopener noreferrer" className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center text-white border border-zinc-700 group-hover:border-orange-500/50 transition-colors">
                  <Github size={24} />
               </a>
               <a href="mailto:shivatripathi8978@gmail.com" className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center text-white border border-zinc-700 group-hover:border-orange-500/50 transition-colors">
                  <Mail size={24} />
               </a>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Experience Section
const Experience = () => {
  const journey = [
    {
      company: "Android Club",
      role: "Event Management Lead",
      period: "2021 - 2025",
      desc: "Organized 7+ technical events with an average engagement of 200+ participants, fostering a vibrant developer community.",
    },
    {
      company: "Vellore Institute of Technology",
      role: "B.Tech Computer Science (8.65 CGPA)",
      period: "2021 - 2025",
      desc: "Specialized in Machine Learning and Software Engineering. Built deep foundations in algorithms and data structures.",
    },
    {
      company: "Achievements",
      role: "Competitive Exams",
      period: "Highlights",
      desc: "Qualified UPSC NDA, UPSC CDS, and AFCAT written examinations, while excelling in academic studies.",
    }
  ];

  return (
    <section id="experience" className="py-32 bg-black border-y border-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <h2 className="text-5xl font-bold text-white tracking-tighter">Professional <br/><span className="text-zinc-600 italic font-medium">Trajectory.</span></h2>
          <p className="max-w-xs text-zinc-500 font-medium">A chronological look at my industry experience and technical leadership roles.</p>
        </div>

        <div className="space-y-4">
          {journey.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 border border-zinc-900 rounded-3xl hover:bg-zinc-900/40 hover:border-zinc-800 transition-all cursor-default flex flex-col md:flex-row justify-between gap-8"
            >
              <div className="flex-1">
                <span className="text-orange-500 font-mono text-xs block mb-2 uppercase tracking-widest">{item.period}</span>
                <h3 className="text-3xl font-bold text-white group-hover:text-orange-500 transition-colors duration-500">{item.company}</h3>
                <p className="text-zinc-500 font-medium text-lg mt-1">{item.role}</p>
              </div>
              <div className="flex-[1.5]">
                <p className="text-zinc-400 leading-relaxed text-lg max-w-xl">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-black min-h-screen text-zinc-100 selection:bg-orange-500 selection:text-black font-sans relative">
      <GridBackground />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
