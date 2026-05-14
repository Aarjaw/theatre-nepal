import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';

export const metadata: Metadata = { title: 'Theatre Groups — Theatre in Nepal' };

const established = [
  { initials: 'SH', name: 'Shilpee Theatre Company', type: 'Established Company', tags: ['Contemporary', 'Classical', 'Training'], desc: "Nepal's most acclaimed ensemble, led by Sunil Pokhrel. Three generations of artists trained through its residency model.", stats: [['42', 'Years'], ['380+', 'Productions'], ['24', 'Members']], grad: 'p4', img: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=900&q=80&fit=crop' },
  { initials: 'GK', name: 'Gurukul Ensemble', type: 'Established Company', tags: ['Black Box', 'Devised', 'Training'], desc: 'Pioneer of the Black Box movement in Nepal. Continuous training programme runs alongside a rigorous production season.', stats: [['29', 'Years'], ['210+', 'Productions'], ['18', 'Members']], grad: 'p1', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80&fit=crop' },
  { initials: 'MT', name: 'Mandala Theatre Collective', type: 'Established Company', tags: ['Political', 'New Writing', 'Festival'], desc: 'Committed to new Nepali playwriting and political drama. Organisers of the Naya Natya new writing festival.', stats: [['22', 'Years'], ['145+', 'Productions'], ['16', 'Members']], grad: 'p2', img: 'https://images.unsplash.com/photo-1563841930606-67e2bce48b78?w=900&q=80&fit=crop' },
  { initials: 'AG', name: 'Aarohan Gurukul', type: 'Established Company', tags: ['Physical', 'Community', 'Site-Specific'], desc: 'Home of physical and community theatre. Outreach work extends well beyond Kathmandu into rural Nepal.', stats: [['18', 'Years'], ['95+', 'Productions'], ['14', 'Members']], grad: 'p3', img: 'https://images.unsplash.com/photo-1567693227657-68c1c7f49c1a?w=900&q=80&fit=crop' },
  { initials: 'ND', name: 'National Dance Theatre Company', type: 'State Company', tags: ['Dance Drama', 'Classical', 'Charya Nritya'], desc: "The country's foremost classical dance-drama ensemble, presenting both traditional and contemporary dance theatre.", stats: [['35', 'Years'], ['290+', 'Productions'], ['32', 'Members']], grad: 'p5', img: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=900&q=80&fit=crop' },
];

const emerging = [
  { initials: 'TH', name: 'Thamel Happening', type: 'Emerging Company', tags: ['Experimental', 'Devised', 'Youth'], desc: 'Founded by Gurukul graduates in 2078 BS. Known for unconventional staging and a commitment to work that defies genre.', stats: [['4', 'Years'], ['12', 'Productions'], ['8', 'Members']], grad: 'p7' },
  { initials: 'NK', name: 'Naya Katha Ensemble', type: 'Emerging Company', tags: ['New Writing', 'Contemporary', 'Feminist'], desc: "A women-led collective foregrounding underrepresented voices in Nepali theatre. Won Shilpee's Best New Company award, 2081 BS.", stats: [['3', 'Years'], ['9', 'Productions'], ['11', 'Members']], grad: 'p8' },
  { initials: 'BT', name: 'Bhumi Theatre', type: 'Community Company', tags: ['Community', 'Rural', 'Forum Theatre'], desc: 'Works primarily in rural communities across Bagmati and Gandaki provinces using Forum Theatre methodologies developed with local participants.', stats: [['6', 'Years'], ['34', 'Projects'], ['Variable', 'Members']], grad: 'p9' },
];

export default function GroupsPage() {
  return (
    <PageLayout>
      <style>{`
        .groups-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem}
        .group-card{background:var(--card-bg);border:var(--border-thin);overflow:hidden;cursor:pointer;transition:.2s;text-decoration:none;display:block;color:inherit}
        .group-card:hover{border-color:rgba(201,168,76,.5);transform:translateY(-2px);text-decoration:none}
        .group-header{height:100px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
        .group-monogram{font-family:'Playfair Display',serif;font-size:2.8rem;font-weight:700;color:rgba(100,80,40,.15);user-select:none;position:absolute}
        .group-initials{font-family:'Playfair Display',serif;font-size:1.3rem;font-weight:600;color:rgba(201,168,76,.55);position:relative;letter-spacing:.08em}
        .group-body{padding:.9rem 1rem 1.1rem}
        .group-name{font-family:'Playfair Display',serif;font-size:1rem;margin-bottom:.15rem}
        .group-type{font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin-bottom:.6rem}
        .group-desc{font-family:'Cormorant Garamond',serif;font-size:.95rem;line-height:1.65;color:var(--prose-color);margin-bottom:.75rem}
        .group-stats{display:flex;gap:1rem;padding-top:.65rem;border-top:var(--border-thin)}
        .group-stat .n{font-family:'Playfair Display',serif;font-size:1rem;color:var(--gold)}
        .group-stat .l{font-size:.56rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text-secondary)}
        .group-tags{display:flex;gap:.35rem;flex-wrap:wrap;margin-bottom:.6rem}
        .group-tag{font-size:.58rem;letter-spacing:.07em;background:var(--surface);border:var(--border-thin);padding:.12rem .42rem;color:var(--text-muted)}
        @media(max-width:768px){.groups-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:480px){.groups-grid{grid-template-columns:1fr}}
      `}</style>

      <div className="page-title">Theatre Groups</div>
      <div className="page-subtitle">Companies, collectives &amp; ensembles working in Nepali theatre</div>

      <div className="filter-bar" style={{ marginBottom: '1.5rem' }}>
        <span className="filter-label">Type</span>
        {['All', 'Established', 'Emerging', 'Student', 'Community', 'Touring'].map(f => (
          <button key={f} className={`filter-btn${f === 'All' ? ' active' : ''}`}>{f}</button>
        ))}
      </div>

      <div className="sec-title">Established Companies</div>
      <div className="groups-grid" style={{ marginBottom: '2rem' }}>
        {established.map(g => (
          <Link key={g.name} href="/group" className="group-card">
            <div className={`group-header ${g.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
              {g.img && <img src={g.img} alt={g.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />}
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                <div className="group-monogram">{g.initials}</div>
              </div>
              <div className="group-initials" style={{ position: 'absolute', zIndex: 2 }}>{g.initials.substring(0, 1) + g.name.split(' ')[0]}</div>
            </div>
            <div className="group-body">
              <div className="group-type">{g.type}</div>
              <div className="group-name">{g.name}</div>
              <div className="group-tags">{g.tags.map(t => <span key={t} className="group-tag">{t}</span>)}</div>
              <div className="group-desc">{g.desc}</div>
              <div className="group-stats">
                {g.stats.map(([n, l]) => <div key={l} className="group-stat"><div className="n">{n}</div><div className="l">{l}</div></div>)}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="sec-title">Emerging &amp; Community</div>
      <div className="groups-grid">
        {emerging.map(g => (
          <Link key={g.name} href="/group" className="group-card">
            <div className={`group-header ${g.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                <div className="group-monogram">{g.initials}</div>
              </div>
              <div className="group-initials" style={{ position: 'absolute', zIndex: 2 }}>{g.initials}</div>
            </div>
            <div className="group-body">
              <div className="group-type">{g.type}</div>
              <div className="group-name">{g.name}</div>
              <div className="group-tags">{g.tags.map(t => <span key={t} className="group-tag">{t}</span>)}</div>
              <div className="group-desc">{g.desc}</div>
              <div className="group-stats">
                {g.stats.map(([n, l]) => <div key={l} className="group-stat"><div className="n">{n}</div><div className="l">{l}</div></div>)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
