import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppConfig, submitLead } from '../lib/config';
import { openWhatsApp } from '../lib/whatsapp';
import { SERVICES, AREAS } from '../lib/data';

export default function Book({ config }: { config: AppConfig }) {
  const { serviceId } = useParams();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: serviceId ? (SERVICES.find(s => s.id === serviceId)?.name || '') : '',
    area: '',
    time: 'ASAP',
    notes: ''
  });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);

  const upd = (k: keyof typeof form) => (e: any) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    if (!form.name.trim() || form.name.length > 80) return setErr('Please enter your name (max 80 chars).');
    if (!/^[0-9+\s-]{7,20}$/.test(form.phone)) return setErr('Enter a valid phone number.');
    if (!form.service) return setErr('Please select a service.');
    if (!form.area) return setErr('Please select your area.');
    if (form.notes.length > 500) return setErr('Notes too long (max 500 chars).');

    const msg =
      `*New Booking — AJMANFIX*\n` +
      `Name: ${form.name}\n` +
      `Phone: ${form.phone}\n` +
      `Service: ${form.service}\n` +
      `Area: ${form.area}\n` +
      `Preferred Time: ${form.time}\n` +
      (form.notes ? `Notes: ${form.notes}\n` : '') +
      `— Sent from AJMANFIX app`;

    // Log to Google Sheet (fire-and-forget)
    submitLead({ ...form, source: 'mobile_app' });
    setSent(true);
    // Open WhatsApp with prefilled message to admin's number
    await openWhatsApp(config.whatsapp, msg);
  };

  return (
    <>
      <h1 className="h1">Book a Service</h1>
      <p className="muted">Fill the form. Tapping submit opens WhatsApp with your details prefilled.</p>

      <form onSubmit={submit} style={{marginTop:14}}>
        <div className="field">
          <label>Full name</label>
          <input value={form.name} onChange={upd('name')} maxLength={80} placeholder="e.g. Ahmed" />
        </div>
        <div className="field">
          <label>Phone / WhatsApp</label>
          <input value={form.phone} onChange={upd('phone')} inputMode="tel" placeholder="+971 50 000 0000" />
        </div>
        <div className="field">
          <label>Service</label>
          <select value={form.service} onChange={upd('service')}>
            <option value="">Select service</option>
            {SERVICES.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Area in Ajman</label>
          <select value={form.area} onChange={upd('area')}>
            <option value="">Select area</option>
            {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Preferred time</label>
          <select value={form.time} onChange={upd('time')}>
            <option>ASAP</option><option>Today</option><option>Tomorrow morning</option>
            <option>Tomorrow evening</option><option>This weekend</option>
          </select>
        </div>
        <div className="field">
          <label>Notes (optional)</label>
          <textarea value={form.notes} onChange={upd('notes')} maxLength={500} placeholder="Describe the problem…" />
        </div>

        {err && <div className="err">{err}</div>}
        <button className="btn btn-wa" type="submit">Send via WhatsApp</button>
        {sent && <div className="callout">Opening WhatsApp… Your lead was also saved for our team.</div>}
      </form>
    </>
  );
}
