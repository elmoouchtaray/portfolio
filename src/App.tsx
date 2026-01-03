import { useState, useEffect } from 'react';
import { Moon, Sun, Mail, Phone, MapPin, ExternalLink, Briefcase, GraduationCap, Code, Palette, Users, Download } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Mohammed-Elmouchtaray-Resume.pdf';
    link.download = 'Mohammed-Elmouchtaray-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">

        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-800/50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent animate-gradient">
                ME
              </span>

              <div className="hidden md:flex space-x-8 items-center">
                <button onClick={() => scrollToSection('about')} className="relative group hover:text-blue-600 dark:hover:text-cyan-400 transition-colors font-medium">
                  About
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                </button>
                <button onClick={() => scrollToSection('experience')} className="relative group hover:text-blue-600 dark:hover:text-cyan-400 transition-colors font-medium">
                  Experience
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                </button>
                <button onClick={() => scrollToSection('projects')} className="relative group hover:text-blue-600 dark:hover:text-cyan-400 transition-colors font-medium">
                  Projects
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                </button>
                <button onClick={() => scrollToSection('skills')} className="relative group hover:text-blue-600 dark:hover:text-cyan-400 transition-colors font-medium">
                  Skills
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                </button>
                <button onClick={() => scrollToSection('contact')} className="relative group hover:text-blue-600 dark:hover:text-cyan-400 transition-colors font-medium">
                  Contact
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 dark:bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                </button>
                <button
                  onClick={handleDownloadCV}
                  className="ml-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleDownloadCV}
                  className="md:hidden px-3 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" />
                  CV
                </button>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-110"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-40 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-white dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 -z-10"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/20 dark:bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center space-y-8">
              <div className="space-y-4 animate-fade-in">
                <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-tight">
                  <span className="block text-gray-900 dark:text-white">Mohammed</span>
                  <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                    Elmouchtaray
                  </span>
                </h1>

                <p className="text-3xl sm:text-4xl text-gray-700 dark:text-gray-300 font-light mt-4">
                  Full-Stack Developer
                </p>

                <p className="max-w-3xl mx-auto text-xl text-gray-600 dark:text-gray-400 leading-relaxed mt-6">
                  Passionné par le développement web et la création d'applications bureautiques, je cherche à mettre mes compétences en développement, en design et en gestion de projets à profit pour contribuer à la création d'outils performants et modernes.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                <button
                  onClick={handleDownloadCV}
                  className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl font-semibold transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-2"
                >
                  <Download className="w-5 h-5 group-hover:animate-bounce" />
                  Download CV
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl border-2 border-gray-200 dark:border-gray-700"
                >
                  Contact Me
                </button>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-8 py-4 border-2 border-blue-600 dark:border-cyan-400 text-blue-600 dark:text-cyan-400 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-xl font-semibold transition-all"
                >
                  View Projects
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                About Me
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mt-4"></div>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100 dark:border-gray-700">
                <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                  Passionné par le développement web et la création d'applications bureautiques, je cherche à mettre mes compétences en développement, en design et en gestion de projets à profit pour contribuer à la création d'outils performants et modernes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Contact Information
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mt-4"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <a href="mailto:elmouchtaraymohamad7@email.com" className="group flex flex-col items-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                  <Mail className="w-8 h-8 text-blue-600 dark:text-cyan-400" />
                </div>
                <h3 className="font-bold text-lg mb-2">Email</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center break-all">
                  elmouchtaraymohamad7@email.com
                </p>
              </a>

              <a href="tel:0693601225" className="group flex flex-col items-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <div className="p-4 bg-cyan-100 dark:bg-cyan-900/30 rounded-full mb-4 group-hover:bg-cyan-200 dark:group-hover:bg-cyan-900/50 transition-colors">
                  <Phone className="w-8 h-8 text-blue-600 dark:text-cyan-400" />
                </div>
                <h3 className="font-bold text-lg mb-2">Phone</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">0693601225</p>
              </a>

              <div className="group flex flex-col items-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
                <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
                  <MapPin className="w-8 h-8 text-blue-600 dark:text-cyan-400" />
                </div>
                <h3 className="font-bold text-lg mb-2">Location</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  ELGHARBIA ZEMAMRA SIDI BENNOUR
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-4">
                <GraduationCap className="w-10 h-10 text-blue-600 dark:text-cyan-400 mr-3" />
                <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Education</h2>
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mt-4"></div>
            </div>

            <div className="max-w-5xl mx-auto space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.02] border-l-4 border-blue-600 dark:border-cyan-400">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-2xl font-bold text-blue-600 dark:text-cyan-400">2023–2025</h3>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">Group IPIRNET, Berrechid</span>
                </div>
                <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">Diplôme en Développement Informatique</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.02] border-l-4 border-cyan-500">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">2022–2023</h3>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">Centre Tamire, El-Jadida</span>
                </div>
                <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">Attestation de formation en Photoshop et Montage vidéo, e-Commerce</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.02] border-l-4 border-blue-500">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-2xl font-bold text-blue-600 dark:text-cyan-400">2020–2021</h3>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">Lycée IBN ARABI, ELgharbia</span>
                </div>
                <p className="text-xl font-semibold text-gray-800 dark:text-gray-200">Baccalauréat SVT</p>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Experience Section */}
        <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-4">
                <Briefcase className="w-10 h-10 text-blue-600 dark:text-cyan-400 mr-3" />
                <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Professional Experience</h2>
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.02] border-t-4 border-blue-600">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-lg font-bold text-blue-600 dark:text-cyan-400 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-lg">04/2025</span>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">1-month internship</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">NEXACOM</h3>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4 flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Deroua
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Development of desktop applications using VB.NET and Microsoft Access to manage complex databases.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.02] border-t-4 border-cyan-500">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-lg font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-900/30 px-3 py-1 rounded-lg">03/2024</span>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">1-month internship</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">UDIGITAL</h3>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4 flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Deroua
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Creation of landing pages using HTML, CSS, and JavaScript. Collaboration with the team to integrate client-specific solutions.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.02] border-t-4 border-blue-500">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-lg font-bold text-blue-600 dark:text-cyan-400 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-lg">07/2023</span>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">1-month internship</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">ARCH'IMMOMAROC</h3>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4 flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  El Jadida
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Design and creation of visual materials in Photoshop for real estate projects.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.02] border-t-4 border-cyan-500">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-lg font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-900/30 px-3 py-1 rounded-lg">04/2023</span>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">1-month internship</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">INFOTOURISMEMAROC</h3>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4 flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  El Jadida
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Creation of advertising visuals and digital media using Photoshop.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Projects</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.03] border border-gray-100 dark:border-gray-700 group">
                <div className="mb-4">
                  <span className="text-sm font-semibold text-blue-600 dark:text-cyan-400 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-lg">04/2025 – 06/2025</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">GestUdigital</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  A desktop management application for a printing agency using VB.NET for the interface and Microsoft Access for the database.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.03] border border-gray-100 dark:border-gray-700 group">
                <div className="mb-4">
                  <span className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-900/30 px-3 py-1 rounded-lg">04/2025</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">Luxury Car Rental Landing Page</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  Online car rental landing page using HTML, CSS, and JavaScript.
                </p>
                <a
                  href="https://luxurycarrental.it.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 font-semibold transition-colors group/link"
                >
                  View Project <ExternalLink className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-[1.03] border border-gray-100 dark:border-gray-700 group">
                <div className="mb-4">
                  <span className="text-sm font-semibold text-blue-600 dark:text-cyan-400 bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-lg">03/2024</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">BTX Maroc Landing Page</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  Landing page presenting construction company services using HTML and CSS.
                </p>
                <a
                  href="https://btxmaroc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 font-semibold transition-colors group/link"
                >
                  View Project <ExternalLink className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-4">
                <Code className="w-10 h-10 text-blue-600 dark:text-cyan-400 mr-3" />
                <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Skills</h2>
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg mr-3">
                    <Code className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold">Web Development</h3>
                </div>
                <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full"></span>
                    HTML
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full"></span>
                    CSS
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full"></span>
                    JavaScript
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full"></span>
                    SQL
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full"></span>
                    VB.NET
                  </li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg mr-3">
                    <Briefcase className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold">Database Management</h3>
                </div>
                <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full"></span>
                    Microsoft Access
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full"></span>
                    SQL Server
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full"></span>
                    PHPMyAdmin
                  </li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg mr-3">
                    <Palette className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold">Graphic Design</h3>
                </div>
                <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full"></span>
                    Photoshop
                  </li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg mr-3">
                    <Users className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold">Soft Skills</h3>
                </div>
                <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full"></span>
                    Project management
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full"></span>
                    Teamwork
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full"></span>
                    Respect for deadlines
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full"></span>
                    Procedures
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Languages Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Languages</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Arabic</h3>
                <p className="text-blue-600 dark:text-cyan-400 font-bold text-lg mb-3 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-lg inline-block">Native</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">Read, Written, Spoken</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">English</h3>
                <p className="text-cyan-600 dark:text-cyan-400 font-bold text-lg mb-3 bg-cyan-100 dark:bg-cyan-900/30 px-4 py-2 rounded-lg inline-block">Intermediate</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">Read, Written, Spoken</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-all transform hover:scale-105 border border-gray-100 dark:border-gray-700">
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">French</h3>
                <p className="text-blue-600 dark:text-cyan-400 font-bold text-lg mb-3 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-lg inline-block">Intermediate</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">Read, Written, Spoken</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-950 dark:from-gray-950 dark:to-black text-white border-t border-gray-800">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center space-y-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 text-sm">
                <a href="mailto:elmouchtaraymohamad7@email.com" className="hover:text-cyan-400 transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  elmouchtaraymohamad7@email.com
                </a>
                <span className="hidden sm:inline text-gray-600">•</span>
                <a href="tel:0693601225" className="hover:text-cyan-400 transition-colors flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  0693601225
                </a>
              </div>

              <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

              <p className="text-sm text-gray-400">
                Copyright © {new Date().getFullYear()} Mohammed Elmouchtaray. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
