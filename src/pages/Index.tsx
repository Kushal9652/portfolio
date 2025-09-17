import MatrixRain from '../components/MatrixRain';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import ContactSection from '../components/ContactSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <MatrixRain />
      <Navigation />
      
      <main>
        <div id="home">
          <HeroSection />
        </div>
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-green-500/20 py-8 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <div className="code-snippet max-w-md mx-auto mb-4">
            <span className="text-green-400">console.log</span>(<span className="text-gray-300">"Thanks for visiting!"</span>);
          </div>
          <p className="text-gray-400">
            © 2024 R Kushal Kumar | Pentester, Web Application Tester & Web Developer. Crafted with 💚 and lots of caffeine.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
