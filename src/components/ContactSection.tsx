
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

const ContactSection = () => {
  const socialLinks = [
    { 
      icon: <Github className="w-6 h-6" />, 
      label: "GitHub", 
      color: "green-400",
      href: "https://github.com/kushal9652",
      onClick: () => window.open('https://github.com/kushal9652', '_blank')
    },
    { 
      icon: <Linkedin className="w-6 h-6" />, 
      label: "LinkedIn", 
      color: "green-400",
      href: "https://www.linkedin.com/in/kushal-kumar07",
      onClick: () => window.open('https://www.linkedin.com/in/kushal-kumar07', '_blank')
    },
    { 
      icon: <Twitter className="w-6 h-6" />, 
      label: "Twitter", 
      color: "green-400",
      href: "https://twitter.com/kushal167",
      onClick: () => window.open('https://twitter.com/kushal167', '_blank')
    },
    { 
      icon: <Mail className="w-6 h-6" />, 
      label: "Email", 
      color: "green-400",
      href: "mailto:kushalkumar1617@gmail.com",
      onClick: () => window.location.href = 'mailto:kushalkumar1617@gmail.com'
    },
  ];

  const handleStartConversation = () => {
    window.location.href = 'mailto:kushalkumar1617@gmail.com?subject=Let\'s work together!';
  };

  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-white">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-white mx-auto"></div>
        </div>

        <div className="mb-12">
          <div className="code-snippet max-w-2xl mx-auto mb-8">
            <div className="text-green-400 mb-2">// Let's collaborate</div>
            <div className="text-gray-300">
              <span className="text-green-400">if</span> (you.have(<span className="text-gray-300">"amazing project"</span>)) &#123;<br/>
              &nbsp;&nbsp;<span className="text-white">me</span>.<span className="text-green-400">contact</span>();<br/>
              &nbsp;&nbsp;<span className="text-green-400">return</span> <span className="text-gray-300">"Let's build something epic!"</span>;<br/>
              &#125;
            </div>
          </div>
          
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            I'm always interested in hearing about new opportunities, 
            exciting projects, and to collaborate in HackerOne & Bugcrowd. Let's connect and create something amazing together!
          </p>
        </div>

        <div className="flex justify-center gap-6 mb-12">
          {socialLinks.map((link, index) => (
            <button
              key={link.label}
              onClick={link.onClick}
              className={`cyber-border p-4 text-${link.color} hover:bg-${link.color} hover:text-black transition-all duration-300 animate-fadeInUp hover:scale-110`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {link.icon}
            </button>
          ))}
        </div>

        <div>
          <button 
            onClick={handleStartConversation}
            className="cyber-border px-12 py-4 text-2xl text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 animate-pulse-glow"
          >
            Start a Conversation
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
