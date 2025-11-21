import { Menu, X } from 'lucide-react';
import { useState } from 'react';

import iitrLogo from '../assets/iitrlogo.png';
import purdueLogo from '../assets/purdue.png';
import sparkLogo from '../assets/spark.png';


interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'abstracts', label: 'Call for Abstracts' },
    { id: 'registration', label: 'Registration' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'speakers', label: 'Speakers' },
    { id: 'logistics', label: 'Logistics' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center py-4">
          <div className="flex items-center cursor-pointer w-full" onClick={() => handleNavigate('home')}>

            {/* LEFT SIDE – LARGE LOGOS */}
            <div className="hidden md:flex items-center space-x-8 mr-10">
              <img
                src={iitrLogo}
                alt="IIT Roorkee"
                className="h-16 w-auto object-contain"
              />
              <img
                src={purdueLogo}
                alt="Purdue University"
                className="h-16 w-auto object-contain"
              />
              <img
                src={sparkLogo}
                alt="SPARC"
                className="h-16 w-auto object-contain"
              />
            </div>


            {/* TITLE SECTION */}
            <div className="leading-tight " >
              <h1 className="text-xl font-bold text-blue-900">
                Data-Driven Climate & Infrastructure Workshop
              </h1>
              <p className="text-sm text-gray-600">
                IIT Roorkee • Feb 2-3, 2026
              </p>
            </div>

          </div>


          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${currentPage === item.id
                  ? 'bg-blue-900 text-white'
                  : 'text-gray-700 hover:bg-blue-50 hover:text-blue-900'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <nav className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${currentPage === item.id
                  ? 'bg-blue-900 text-white'
                  : 'text-gray-700 hover:bg-blue-50'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
