import { AppConfig } from '../lib/config';
import { openWhatsApp, openTel } from '../lib/whatsapp';

export default function Contact({ config }: { config: AppConfig }) {
  return (
    <>
      <h1 className="h1">Contact Us</h1>
      <p className="muted">We're online 24/7 across Ajman.</p>
      <div className="list" style={{marginTop:14}}>
        <button className="btn btn-primary" onClick={() => openTel(config.phone)}>Call +{config.phone}</button>
        <button className="btn btn-wa" style={{marginTop:10}} onClick={() => openWhatsApp(config.whatsapp, 'Hi AJMANFIX')}>WhatsApp +{config.whatsapp}</button>
      </div>
      <p className="muted" style={{marginTop:16, fontSize:12}}>Number auto-updates from admin config.</p>
    </>
  );
}
