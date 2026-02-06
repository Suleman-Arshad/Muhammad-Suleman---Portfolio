import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Projects data from resume
const projects = [
  {
    id: 1,
    title: "Adventure Quest Game",
    description: "Architected a C++ adventure game leveraging SFML for GUI rendering and OOP for game logic. Utilized inheritance to create a hierarchical entity system (Players, NPCs, Enemies) and managed game states using an extensible state machine.",
    image: "/public/aq.png",
    tags: ["C++", "SFML", "OOP", "Game Development"],
    link: "https://github.com/Suleman-Arshad/Adventure-Quest-Game"
  },
  {
    id: 2,
    title: "Atari Breakout Arcade Game",
    description: "Engineered a hardware-level Atari Breakout arcade game using x86 Assembly Language. Interfaced directly with VGA Video Memory to render real-time graphics and implemented custom interrupt handlers for responsive keyboard input.",
    image: "/public/ab.png",
    tags: ["x86 Assembly", "VGA Programming", "Hardware", "Low-Level"],
    link: "https://github.com/Suleman-Arshad/Attari-Breakout-Arcade-Game-NASM-16-bit-COAL"
  },
  {
    id: 3,
    title: "Mafia Wars Game",
    description: "Developed a file-based game using C++ and OOP principles. Implemented modular components for game entities and mechanics with persistent data storage in text files.",
    image: "/public/mw.png",
    tags: ["C++", "OOP", "File I/O", "Game Development"],
    link: "https://github.com/Suleman-Arshad/Mafia-and-Civilian-s-Game"
  },
  {
    id: 4,
    title: "Fantasy Arena Battle Game",
    description: "Built a turn-based RPG simulation featuring a modular OOP architecture. Managed game logic through custom classes for entity stats and combat mechanics with randomized event triggers.",
    image: "/public/fa.png",
    tags: ["C++", "OOP", "Console Application", "Game Design"],
    link: "https://github.com/Suleman-Arshad/Fantasy-arena-game"
  },
  {
    id: 5,
    title: "University Management System",
    description: "Architected a complex system using manually implemented data structures: AVL Trees for room booking, Graphs with Dijkstra's algorithm for pathfinding, and Hash Tables for user authentication.",
    image: "/public/um.png",
    tags: ["C++", "Data Structures", "AVL Trees", "Graphs", "Hash Tables"],
    link: "https://github.com/Suleman-Arshad/University-Management-System-using-Data-Structures"
  },
  {
    id: 6,
    title: "QR Code Generator",
    description: "Engineered a data-encoding utility that transforms text and URLs into standardized QR codes. Leveraged PyQRCode and Pillow libraries with adjustable error correction levels and optimized image scaling.",
    image: "/public/qr.png",
    tags: ["Python", "PyQRCode", "Pillow", "Data Encoding"],
    link: "https://github.com/Suleman-Arshad/Python-Projects/blob/main/QR_code_Generator.py"
  },
  {
    id: 7,
    title: "Rain Detector System",
    description: "Engineered an intelligent environmental monitoring system utilizing a rain sensor and microcontroller to detect precipitation levels. Developed responsive logic framework to trigger automated alerts or mechanical actions.",
    image: "/public/rd.png",
    tags: ["Arduino/ESP32", "DLD", "Hardware Integration", "IoT"],
    link: "#"
  }
];

// Skills data from resume
const skills = [
  { name: "C++", level: 90 },
  { name: "Python", level: 85 },
  { name: "x86 Assembly", level: 85 },
  { name: "C", level: 80 },
  { name: "Data Structures", level: 85 },
  { name: "HTML/CSS", level: 75 },
  { name: "Git/GitHub", level: 80 },
  { name: "Robotics", level: 70 }
];

// Certifications data from resume
const certifications = [
  {
    id: 1,
    name: "HTML (Intermediate)",
    issuer: "Certificate",
    date: "Feb 2024 - Present"
  },
  {
    id: 2,
    name: "JavaScript (Fundamentals)",
    issuer: "Certificate",
    date: "Feb 2024 - Present"
  },
  {
    id: 3,
    name: "Git/GitHub (Intermediate)",
    issuer: "Certificate",
    date: "Apr 2025 - Present"
  },
  {
    id: 4,
    name: "Microsoft Office (Intermediate)",
    issuer: "Certificate",
    date: "Apr 2023 - Sep 2023"
  },
  {
    id: 5,
    name: "Robotics (Intermediate)",
    issuer: "Certificate",
    date: "Apr 2023"
  }
];

// Education data
const education = [
  {
    degree: "Bachelor of Computer Science",
    institution: "FAST-NUCES Faisalabad, Pakistan",
    period: "2024 - Present"
  },
  {
    degree: "Intermediate in Computer Science",
    institution: "Punjab College of Commerce Faisalabad, Pakistan",
    period: "2022 - 2024"
  }
];

// Activities data
const activities = [
  {
    role: "Marketing Team Member",
    organization: "Daira Marketing Team",
    period: "2025",
    description: "Collaborated to execute marketing strategies for events"
  },
  {
    role: "Event Host",
    organization: "FAST Gaming Society",
    period: "2025 - Present",
    description: "Hosted Tekken-7 gaming events and managed tournament logistics"
  }
];

// Social links with SVG icons
const socialLinks = [
  { 
    name: "LinkedIn", 
    url: "https://www.linkedin.com/in/suleman-arshad-b8867b33a/", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
      </svg>
    )
  },
  { 
    name: "GitHub", 
    url: "https://github.com/Suleman-Arshad", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    )
  },
  { 
    name: "LeetCode", 
    url: "https://leetcode.com/u/Suleman-Arshad/", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.5 16.528H15.97V8.584h-3.51v7.944H10.93V6.08h5.07v10.448z"/>
      </svg>
    )
  },
  { 
    name: "Email", 
    url: "mailto:sulemanarshad0682@gmail.com", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22 6 12 13 2 6"></polyline>
      </svg>
    )
  }
];

// Skill bar component
const SkillBar = ({ skill }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1">
      <span className="font-medium text-slate-800">{skill.name}</span>
      <span className="text-slate-600">{skill.level}%</span>
    </div>
    <div className="w-full bg-slate-200 rounded-full h-2.5">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-2.5 rounded-full bg-indigo-600"
      ></motion.div>
    </div>
  </div>
);

// Project card component with fixed height and consistent layout
const ProjectCard = ({ project }) => (
  <motion.div
    whileHover={{ y: -10 }}
    transition={{ duration: 0.3 }}
    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
  >
    <div className="relative h-48 overflow-hidden">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <h3 className="text-xl font-bold text-white">{project.title}</h3>
      </div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <p className="text-slate-600 mb-4 flex-grow line-clamp-3">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag, index) => (
          <span 
            key={index} 
            className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
      <a 
        href={project.link} 
        className="mt-auto inline-flex items-center text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
      >
        View Details →
      </a>
    </div>
  </motion.div>
);

// Certification card component
const CertificationCard = ({ cert }) => (
  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 transition-colors h-full flex flex-col">
    <h3 className="font-bold text-lg text-slate-900 mb-1">{cert.name}</h3>
    <p className="text-indigo-600 font-medium mb-1">{cert.issuer}</p>
    <p className="text-slate-600 text-sm mt-auto">{cert.date}</p>
  </div>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setContactStatus('submitting');
    
    // Simulate form submission
    setTimeout(() => {
      setContactStatus('success');
      e.target.reset();
      
      // Reset status after 5 seconds
      setTimeout(() => setContactStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="font-sans text-slate-800">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'bg-white/95 backdrop-blur-sm shadow-md py-2' : 'bg-transparent py-4'
      }`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600"
          >
         
          </motion.div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {['Home', 'About', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`font-medium transition-colors ${
                  scrolled 
                    ? 'text-slate-800 hover:text-indigo-600' 
                    : 'text-white hover:text-indigo-200'
                }`}
              >
                {item}
              </a>
            ))}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 !text-white px-5 py-2.5 rounded-full font-medium shadow-lg hover:shadow-indigo-500/30 transition-shadow"
            >
              Hire Me
            </motion.a>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className={`p-2 rounded-md transition-colors ${
                scrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/20'
              }`}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-white/95 backdrop-blur-sm mt-4 py-4"
          >
            <div className="flex flex-col items-center space-y-4">
              {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-medium text-slate-800 hover:text-indigo-600 py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 !text-white px-6 py-2.5 rounded-full font-medium shadow-lg"
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-violet-50"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-12 md:mb-0">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-6xl font-bold mb-4"
              >
                Muhammad <span className="text-indigo-600">Suleman</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-2xl font-medium text-indigo-700 mb-6"
              >
                Computer Science Student & Developer
              </motion.p>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-xl text-slate-600 mb-8 max-w-xl"
              >
                Specializing in C++, Python, and low-level programming with experience in game development, system design, and hardware integration.
              </motion.p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#projects"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 !text-white px-6 py-3.5 rounded-xl font-medium shadow-lg hover:shadow-indigo-500/30 transition-shadow text-center"
                >
                  View My Projects
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact"
                  className="bg-white text-indigo-600 border border-indigo-200 px-6 py-3.5 rounded-xl font-medium shadow hover:shadow-md transition-shadow text-center"
                >
                  Contact Me
                </motion.a>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {['C++', 'Python', 'x86 Assembly', 'Data Structures', 'Game Dev'].map((skill, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
            {/* Profile image */}
            <div className="md:w-1/2 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="relative"
              >
                <div className="absolute -inset-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full opacity-20 blur-3xl"></div>
                <img 
                  src="/public/lo.png" 
                  alt="Muhammad Suleman"
                  className="relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-white shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-indigo-600 font-medium"
            >
              About Me
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              My Journey in Computer Science
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600"
            >
              I'm passionate about solving complex problems through code and building systems that make a difference.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <p className="text-lg text-slate-700 leading-relaxed">
                I am a dedicated Computer Science student at FAST-NUCES with a strong foundation in programming languages like C++, Python, and x86 Assembly. My passion lies in low-level programming, game development, and creating efficient algorithms using custom data structures.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                I thrive on tackling challenging problems and continuously expanding my technical skills through hands-on projects and certifications. My experience spans from hardware-level programming to application development.
              </p>
              
              <div className="pt-4 border-t border-slate-200">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-indigo-600">2+</div>
                    <div className="text-slate-600">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-indigo-600">7+</div>
                    <div className="text-slate-600">Projects Built</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-indigo-600">5+</div>
                    <div className="text-slate-600">Certifications</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h3 className="font-bold text-xl text-slate-900 mb-3">Education</h3>
                {education.map((edu, index) => (
                  <div key={index} className="mb-4 border-l-2 border-indigo-200 pl-4 py-1">
                    <div className="font-medium">{edu.degree}</div>
                    <div className="text-indigo-600">{edu.institution}</div>
                    <div className="text-slate-600 text-sm">{edu.period}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <h3 className="font-bold text-xl text-slate-900 mb-3">Activities</h3>
                {activities.map((activity, index) => (
                  <div key={index} className="mb-3">
                    <div className="font-medium">{activity.role} @ {activity.organization}</div>
                    <div className="text-slate-600 text-sm">{activity.period}</div>
                    <div className="text-slate-700">{activity.description}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="space-y-6">
                <h3 className="font-bold text-2xl text-slate-900 mb-2">Technical Skills</h3>
                {skills.map((skill, index) => (
                  <SkillBar key={index} skill={skill} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-indigo-600 font-medium"
            >
              Certifications
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Professional Credentials
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600"
            >
              I continuously expand my skill set through certifications in various technologies and domains.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="h-full"
              >
                <CertificationCard cert={cert} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - Fixed height cards */}
      <section id="projects" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-indigo-600 font-medium"
            >
              Featured Projects
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              My Technical Projects
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600"
            >
              Here are some of my projects showcasing my skills in C++, Assembly, Python, and system design.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-indigo-600 font-medium"
            >
              Get In Touch
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Let's Work Together
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600"
            >
              Have a project in mind or want to discuss opportunities? I'd love to hear from you!
            </motion.p>
          </div>
          
          <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="p-6 md:p-8">
              {contactStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2 flex-shrink-0">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Thank you! I'll get back to you soon.</span>
                </motion.div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    placeholder="How can I help you?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    placeholder="Tell me about your project or opportunity..."
                  ></textarea>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={contactStatus === 'submitting'}
                  className={`w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium py-3.5 px-6 rounded-xl shadow-lg hover:shadow-indigo-500/30 transition-all ${
                    contactStatus === 'submitting' ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {contactStatus === 'submitting' ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending message...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </form>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <div className="text-lg font-medium mb-2">Or connect with me directly:</div>
            <div className="flex justify-center space-x-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-slate-700 hover:text-indigo-600 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <div className="mt-4 text-slate-600">
              sulemanarshad0682@gmail.com | +92 3194204249
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 mb-4">
                Suleman
              </div>
              <p className="mb-4">
                Computer Science student specializing in C++, low-level programming, and system design. Building efficient solutions through clean code and innovative approaches.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-slate-400 hover:text-white transition-colors"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                  <li key={item}>
                    <a 
                      href={`#${item.toLowerCase()}`} 
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-1 mr-3 flex-shrink-0 text-indigo-400">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>Faisalabad, Pakistan</span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-1 mr-3 flex-shrink-0 text-indigo-400">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>+92 3194204249</span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-1 mr-3 flex-shrink-0 text-indigo-400">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22 6 12 13 2 6"></polyline>
                  </svg>
                  <span>sulemanarshad0682@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500">
            <p>© {new Date().getFullYear()} Muhammad Suleman. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: scrolled ? 1 : 0, y: scrolled ? 0 : 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-full shadow-lg z-40"
        aria-label="Scroll to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 19V5M5 12l7-7 7 7"></path>
        </svg>
      </motion.button>
    </div>
  );
}
