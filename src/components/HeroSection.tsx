import { ChevronDown } from 'lucide-react';
import TypewriterText from './TypewriterText';
import profileImage from '../assets/profile.jpeg';

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden">
      <div className="text-center z-10 max-w-6xl mx-auto px-4">
        <div className="mb-8 animate-fadeInUp flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 overflow-hidden rounded-full border-2 border-green-400 animate-pulse flex-shrink-0">
            <img 
              src={profileImage} 
              alt="R Kushal Kumar - Security Researcher" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-white animate-glow">
            <TypewriterText text="R KUSHAL KUMAR" delay={150} />
          </h1>
        </div>
        
        <div className="mb-8 animate-fadeInUp animation-delay-300">
          <h2 className="text-xl md:text-2xl lg:text-4xl mb-6 text-green-400 font-light">
            <TypewriterText text="Full Stack Developer | Security Researcher | CTFer | Hack the Box" delay={100} />
          </h2>
        </div>

        <div className="mb-12 animate-fadeInUp animation-delay-600">
          <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Building and securing web applications through  penetration testing, full-stack development, and security research.
            ctfer (hack the box,Try hack me,hackerone101), security assessments, and modern web applications.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp animation-delay-900">
          <button 
            onClick={() => scrollToSection('projects')}
            className="cyber-border px-8 py-3 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 animate-pulse-glow"
          >
            View My Work
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="border border-green-400/50 px-8 py-3 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300"
          >
            Get In Touch
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-green-400" />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-4 h-4 border border-green-400 rotate-45 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-6 h-6 border border-green-400 animate-spin" style={{animationDuration: '8s'}}></div>
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-green-400 animate-pulse"></div>
      <div className="absolute bottom-60 right-10 w-5 h-5 border border-green-400 rotate-12 animate-pulse"></div>
    </section>
  );
};

export default HeroSection;
