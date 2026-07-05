import { Link } from 'react-router-dom';
import { AppConfig } from '../lib/config';
import { SERVICES } from '../lib/data';

export default function Services({ config: _config }: { config: AppConfig }) {
  return (
    <>
      <h1 className="h1">Our Services</h1>
      <p className="muted">Choose a service to book. Licensed technicians, transparent pricing.</p>
      <div className="list" style={{marginTop:14}}>
        {SERVICES.map(s => (
          <Link key={s.id} to={`/book/${s.id}`} className="row" style={{display:'block'}}>
            <strong>{s.name}</strong>
            <small>{s.desc}</small>
          </Link>
        ))}
      </div>
    </>
  );
}
