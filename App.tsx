import { useEffect, useState } from 'react';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import { Home as HomeIcon, Wrench, CalendarCheck, MapPin, Phone } from 'lucide-react';
import { loadConfig, AppConfig, DEFAULT_PHONE } from './lib/config';
import Home from './pages/Home';
import Services from './pages/Services';
import Book from './pages/Book';
import Areas from './pages/Areas';
import Contact from './pages/Contact';

export default function App() {
  const [config, setConfig] = useState<AppConfig>({ phone: DEFAULT_PHONE, whatsapp: DEFAULT_PHONE });

  useEffect(() => { loadConfig().then(setConfig); }, []);

  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="logo">AJMAN<span>FIX</span></Link>
        <a className="icon-btn" href={`tel:+${config.phone}`} aria-label="Call"><Phone size={22} /></a>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home config={config} />} />
          <Route path="/services" element={<Services config={config} />} />
          <Route path="/book" element={<Book config={config} />} />
          <Route path="/book/:serviceId" element={<Book config={config} />} />
          <Route path="/areas" element={<Areas />} />
          <Route path="/contact" element={<Contact config={config} />} />
        </Routes>
      </main>

      <nav className="tabbar">
        <NavLink to="/" end><HomeIcon size={20} /><span>Home</span></NavLink>
        <NavLink to="/services"><Wrench size={20} /><span>Services</span></NavLink>
        <NavLink to="/book"><CalendarCheck size={20} /><span>Book</span></NavLink>
        <NavLink to="/areas"><MapPin size={20} /><span>Areas</span></NavLink>
        <NavLink to="/contact"><Phone size={20} /><span>Contact</span></NavLink>
      </nav>
    </div>
  );
}
