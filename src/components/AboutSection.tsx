import { Code2, Shield, Zap, Target } from 'lucide-react';
import profileImage from '../assets/profile.jpeg';

const AboutSection = () => {
  const skills = [
    { icon: <Shield className="w-8 h-8" />, name: "Security Testing", color: "green-400" },
    { icon: <Target className="w-8 h-8" />, name: "Penetration Testing", color: "green-400" },
    { icon: <Code2 className="w-8 h-8" />, name: "Web Development", color: "green-400" },
    { icon: <Zap className="w-8 h-8" />, name: "Problem Solving", color: "green-400" },
  ];

  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-white">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-white mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slideInLeft">
            <div className="flex items-center gap-6 mb-6">
              <div className="w-24 h-24 overflow-hidden rounded-full border-2 border-green-400 animate-pulse flex-shrink-0">
                <img 
                  src={profileImage} 
                  alt="R Kushal Kumar - Penetration Tester & Web Developer" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-green-400">R Kushal Kumar</h3>
                <p className="text-gray-300">Full Stack Developer | Security Researcher | CTFer</p>
              </div>
            </div>
            
            <div className="code-snippet">
              <div className="text-green-400 mb-2">// Developer Profile</div>
              <div className="text-gray-300">
                <span className="text-green-400">const</span> developer = &#123;<br/>
                &nbsp;&nbsp;<span className="text-white">name</span>: <span className="text-gray-300">"R Kushal Kumar"</span>,<br/>
                &nbsp;&nbsp;<span className="text-white">role</span>: <span className="text-gray-300">"Full Stack Developer | Security Researcher | CTFer"</span>,<br/>
                &nbsp;&nbsp;<span className="text-white">leetcode</span>: <span className="text-gray-300">"100+ problems solved"</span>,<br/>
                &nbsp;&nbsp;<span className="text-white">passion</span>: <span className="text-gray-300">"Securing digital assets & building robust applications"</span><br/>
                &#125;;
              </div>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a dedicated security enthusiast and web developer, learning penetration testing, 
              vulnerability assessment, and secure application development. I combine offensive security expertise 
              with strong coding skills to identify and fix security weaknesses.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              <span className="text-green-400 font-semibold">Security Focus:</span> Ethical hacking, web app testing, AI-powered security tools<br/>
              <span className="text-green-400 font-semibold">Development:</span> Full-stack applications with security-first mindset<br/>
              <span className="text-green-400 font-semibold">Problem Solving:</span> 100+ LeetCode problems and growing
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`cyber-border p-6 text-center group hover:scale-105 transition-all duration-300 animate-fadeInUp`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`text-${skill.color} mb-4 group-hover:animate-pulse`}>
                  {skill.icon}
                </div>
                <h3 className={`text-${skill.color} font-semibold`}>{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
