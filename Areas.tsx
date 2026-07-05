import { AREAS } from '../lib/data';
export default function Areas() {
  return (
    <>
      <h1 className="h1">Areas We Cover</h1>
      <p className="muted">We serve all major zones in Ajman, 7 days a week.</p>
      <div className="grid" style={{marginTop:14}}>
        {AREAS.map(a => <div key={a} className="card"><h3>{a}</h3><p>Ajman</p></div>)}
      </div>
    </>
  );
}
