import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';

export const metadata: Metadata = { title: 'Theatre Houses — Theatre in Nepal' };

const houses = [
  { name: 'Shilpee Theatre', nep: 'शिल्पी थिएटर', tags: ['Proscenium', 'Black Box', 'Battisputali'], desc: "One of Kathmandu's oldest and most respected theatre spaces. Home to Sunil Pokhrel's transformative productions since 2040 BS. Known for an ensemble-based approach that has trained three generations of Nepali artists.", stats: [['42', 'Years Active'], ['380+', 'Productions'], ['200', 'Seat Capacity']], playing: 'Now playing: Seto Bagh, Chhaya', img: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=900&q=80&fit=crop' },
  { name: 'Gurukul', nep: 'गुरुकुल', tags: ['Black Box', 'Thamel', 'Training'], desc: 'Founded in 2053 BS by Sunil Pokhrel and Dayahang Rai. Gurukul pioneered the Black Box movement in Nepal and remains the country\'s most influential theatre-as-school model, running continuous training alongside its programme.', stats: [['29', 'Years Active'], ['210+', 'Productions'], ['80', 'Seat Capacity']], playing: 'Now playing: Masan, Agan', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&fit=crop' },
  { name: 'Mandala Theatre', nep: 'मण्डला थिएटर', tags: ['Proscenium', 'Kamaladi'], desc: 'Mandala has built its reputation on political and contemporary drama with a particular commitment to new Nepali playwrights. Its annual new writing festival — Naya Natya — is the country\'s most prestigious platform for unproduced scripts.', stats: [['22', 'Years Active'], ['145+', 'Productions'], ['150', 'Seat Capacity']], playing: 'Now playing: Kagbeni', img: 'https://images.unsplash.com/photo-1563841930606-67e2bce48b78?w=900&q=80&fit=crop' },
  { name: 'National Dance Theatre', nep: 'राष्ट्रिय नृत्य थिएटर', tags: ['Dance Drama', 'Classical', 'Ratna Park'], desc: "Nepal's foremost venue for classical and contemporary dance drama. The NDT presents traditional forms — Charya Nritya, Deuda, Maruni — alongside commissions that fuse these traditions with contemporary movement vocabulary.", stats: [['35', 'Years Active'], ['290+', 'Productions'], ['320', 'Seat Capacity']], playing: 'Now playing: Kumari', img: 'https://images.unsplash.com/photo-1567693227657-68c1c7f49c1a?w=900&q=80&fit=crop' },
  { name: 'Aarohan Gurukul', nep: 'आरोहण गुरुकुल', tags: ['Black Box', 'Physical Theatre', 'Boudha'], desc: 'Aarohan Gurukul is the principal home of physical and community theatre in Nepal. Founded by Ashesh Malla, it operates both as a producing house and a community outreach programme, with particular focus on work outside the Kathmandu valley.', stats: [['18', 'Years Active'], ['95+', 'Productions'], ['60', 'Seat Capacity']], playing: 'Now playing: Agan', img: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=900&q=80&fit=crop' },
];

export default function TheatreHousesPage() {
  return (
    <PageLayout>
      <style>{`
        .houses-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}
        .house-card{background:var(--card-bg);border:var(--border-thin);overflow:hidden;cursor:pointer;transition:.2s;text-decoration:none;display:block;color:inherit}
        .house-card:hover{border-color:rgba(201,168,76,.5);transform:translateY(-2px);text-decoration:none}
        .house-hero{height:160px;display:flex;align-items:flex-end;padding:1rem;position:relative;overflow:hidden}
        .house-overlay{position:absolute;inset:0;background:linear-gradient(0deg,rgba(15,10,5,.9) 30%,rgba(15,10,5,.1))}
        .house-name{position:relative;font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:700;color:var(--text-primary);line-height:1.1}
        .house-name-nep{position:relative;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:.9rem;color:var(--text-muted)}
        .house-body{padding:1.1rem}
        .house-desc{font-family:'Cormorant Garamond',serif;font-size:1rem;line-height:1.75;color:var(--prose-color);margin-bottom:.9rem}
        .house-stats{display:flex;gap:1.2rem;padding-top:.8rem;border-top:var(--border-thin)}
        .house-stat .n{font-family:'Playfair Display',serif;font-size:1.1rem;color:var(--gold)}
        .house-stat .l{font-size:.58rem;letter-spacing:.1em;text-transform:uppercase;color:var(--text-secondary);margin-top:.1rem}
        .house-tags{display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.75rem}
        .house-tag{font-size:.6rem;letter-spacing:.08em;background:var(--surface2);border:var(--border-thin);padding:.15rem .5rem;color:var(--text-secondary)}
        .now-playing-t{font-size:.65rem;color:var(--gold);margin-top:.6rem;letter-spacing:.06em}
        @media(max-width:768px){.houses-grid{grid-template-columns:1fr}}
      `}</style>

      <div className="page-title">Theatre Houses</div>
      <div className="page-subtitle">Kathmandu's venues — their history, programmes &amp; stages</div>

      <div className="filter-bar" style={{ marginBottom: '1.5rem' }}>
        <span className="filter-label">Filter</span>
        {['All', 'Proscenium', 'Black Box', 'Outdoor', 'Kathmandu', 'Lalitpur', 'Bhaktapur'].map(f => (
          <button key={f} className={`filter-btn${f === 'All' ? ' active' : ''}`}>{f}</button>
        ))}
      </div>

      <div className="houses-grid">
        {houses.map(h => (
          <Link key={h.name} href="/theatre-house" className="house-card">
            <div className="house-hero">
              <img src={h.img} alt={h.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.38 }} />
              <div className="house-overlay"></div>
              <div>
                <div className="house-name">{h.name}</div>
                <div className="house-name-nep">{h.nep}</div>
              </div>
            </div>
            <div className="house-body">
              <div className="house-tags">{h.tags.map(t => <span key={t} className="house-tag">{t}</span>)}</div>
              <div className="house-desc">{h.desc}</div>
              <div className="house-stats">
                {h.stats.map(([n, l]) => (
                  <div key={l} className="house-stat"><div className="n">{n}</div><div className="l">{l}</div></div>
                ))}
              </div>
              <div className="now-playing-t">{h.playing}</div>
            </div>
          </Link>
        ))}

        {/* Placeholder */}
        <div style={{ background: 'var(--card-bg)', border: 'var(--border-thin)', borderStyle: 'dashed', opacity: .55, overflow: 'hidden' }}>
          <div className="house-hero">
            <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&fit=crop" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.2 }} />
            <div className="house-overlay"></div>
            <div>
              <div className="house-name" style={{ color: 'var(--text-secondary)' }}>Your Theatre Here</div>
              <div className="house-name-nep">Submit a listing</div>
            </div>
          </div>
          <div className="house-body">
            <div className="house-desc">Is your theatre not listed? We welcome submissions from all Nepali theatre houses, amateur societies, and festival venues.</div>
            <div style={{ marginTop: '.75rem' }}><button className="btn-outline" style={{ fontSize: '.65rem' }}>Submit a Listing →</button></div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
