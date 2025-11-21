import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CallForAbstracts from './pages/CallForAbstracts';
import Registration from './pages/Registration';
import Schedule from './pages/Schedule';
import Speakers from './pages/Speakers';
import Logistics from './pages/Logistics';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'abstracts':
        return <CallForAbstracts />;
      case 'registration':
        return <Registration />;
      case 'schedule':
        return <Schedule />;
      case 'speakers':
        return <Speakers />;
      case 'logistics':
        return <Logistics />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
