import { Mail, Phone, Linkedin, Code2 } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Mahasri A</h3>
            <p className="text-gray-400 leading-relaxed">
              Full Stack Developer. Aspiring Full Stack Developer learning front-end and back-end technologies
              with strong interest in web development.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Mail size={20} />
                <a href="mailto:mahasri1605@gmail.com">
                  mahasri1605@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Phone size={20} />
                <a href="tel:+917871048716">
                  +91 7871048716
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
                <a
                  href="https://www.linkedin.com/in/mahasri-a-47819a32a"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Code2 size={20} />
                <a
                  href="https://skillrack.com/faces/candidate/manageprofile.xhtml"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  SkillRack
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <button
                onClick={() => scrollToSection('home')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('certifications')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Certifications
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Mahasri A. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
