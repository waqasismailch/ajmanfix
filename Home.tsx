import { Link } from 'react-router-dom';
import { AirVent, Wrench, Zap, Paintbrush, Sparkles, Bug } from 'lucide-react';
import { AppConfig } from '../lib/config';
import { openWhatsApp, openTel } from '../lib/whatsapp';

const QUICK = [
  { id: 'ac', name: 'AC Repair', Icon: AirVent },
  { id: 'plumbing', name: 'Plumbing', Icon: Wrench },
  { id: 'electrical', name: 'Electrical', Icon: Zap },
  { id: 'painting', name: 'Painting', Icon: Paintbrush },
  { id: 'cleaning', name: 'Cleaning', Icon: Sparkles },
  { id: 'pest', name: 'Pest Control', Icon: Bug }
];

export default function Home({ config }: { config: AppConfig }) {
  return (
    <>
      <section className="hero">
        <span className="chip">Ajman • 24/7</span>
        <h1 style={{marginTop:8}}>Fast home services, done right.</h1>
        <p>AC, plumbing, electrical, cleaning & more — across all Ajman.</p>
        <Link to="/book" className="btn btn-primary">Book a Service</Link>
        <button
          className="btn btn-wa"
          style={{marginTop:10}}
          onClick={() => openWhatsApp(config.whatsapp, "Hi AJMANFIX, I'd like to book a service.")}
        >WhatsApp Now</button>
      </section>

      <h2 className="h2">Popular Services</h2>
      <div className="grid">
        {QUICK.map(s => (
          <Link key={s.id} to={`/book/${s.id}`} className="card">
            <div className="ico"><s.Icon size={22} /></div>
            <h3>{s.name}</h3>
            <p>Tap to book</p>
          </Link>
        ))}
      </div>

      <h2 className="h2">Contact</h2>
      <div className="list">
        <button className="row" onClick={() => openTel(config.phone)} style={{border:0, width:'100%', textAlign:'left'}}>
          <div><strong>Call us</strong><small>+{config.phone}</small></div>
          <span className="chip">Call</span>
        </button>
        <button className="row" onClick={() => openWhatsApp(config.whatsapp, 'Hi AJMANFIX')} style={{border:0, width:'100%', textAlign:'left'}}>
          <div><strong>WhatsApp</strong><small>+{config.whatsapp}</small></div>
          <span className="chip" style={{background:'rgba(37,211,102,.15)', color:'#25d366'}}>Chat</span>
        </button>
      </div>
    </>
  );
}
