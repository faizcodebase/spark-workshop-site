import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">About the Workshop</h3>
            <p className="text-blue-100 text-sm leading-relaxed">
              Data-Driven Climate Change and Resilient Infrastructure workshop brings together leading experts,
              researchers, and practitioners to address critical challenges in climate resilience and sustainable infrastructure.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('abstracts')} className="text-blue-100 hover:text-white text-sm transition-colors">
                  Submit Abstract
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('registration')} className="text-blue-100 hover:text-white text-sm transition-colors">
                  Register Now
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('schedule')} className="text-blue-100 hover:text-white text-sm transition-colors">
                  Program Schedule
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('speakers')} className="text-blue-100 hover:text-white text-sm transition-colors">
                  Speakers
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin size={16} className="mt-1 mr-2 flex-shrink-0" />
                <p className="text-blue-100 text-sm">
                  Department of Civil Engineering<br />
                  IIT Roorkee, Uttarakhand 247667, India
                </p>
              </div>
              <div className="flex items-center">
                <Mail size={16} className="mr-2 flex-shrink-0" />
                <a href="mailto:sparkworkshop2026@gmail.com" className="text-blue-100 hover:text-white text-sm transition-colors">
                  sparkworkshop2026@gmail.com
                </a>
              </div>
              <div className="flex items-center">
                <Phone size={16} className="mr-2 flex-shrink-0" />
                <span className="text-blue-100 text-sm">+91-95369-32669</span>
              </div>
            </div>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-blue-100 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-blue-100 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/safetrip-lab-iitr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-100 hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>

            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-blue-100 text-sm">
            © 2025 IIT Roorkee. All rights reserved. Organized under SPARC Program.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
