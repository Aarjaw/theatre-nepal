import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';

export const metadata: Metadata = { title: 'Artists — Theatre in Nepal' };

const actors = [
  { name: 'Prakash Gurung', disc: 'Actor · Writer', credits: 34, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&fit=crop&crop=face', initials: 'PG' },
  { name: 'Sujata Maharjan', disc: 'Actor', credits: 28, img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80&fit=crop&crop=face', initials: 'SM' },
  { name: 'Dinesh KC', disc: 'Actor', credits: 21, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&fit=crop&crop=face', initials: 'DK' },
  { name: 'Rupa Poudel', disc: 'Actor', credits: 19, img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80&fit=crop&crop=face', initials: 'RP' },
  { name: 'Ashesh Malla', disc: 'Actor · Director', credits: 45, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80&fit=crop&crop=face', initials: 'AM' },
];
const directors = [
  { name: 'Sunil Pokhrel', disc: 'Director', credits: 82, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80&fit=crop&crop=face', initials: 'SP' },
  { name: 'Rajesh Hamal', disc: 'Director', credits: 31, img: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&q=80&fit=crop&crop=face', initials: 'RH' },
];
const writers = [
  { name: 'Pramila Rai', disc: 'Playwright', credits: 14, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&fit=crop&crop=face', initials: 'PR' },
  { name: 'Dayahang Rai', disc: 'Playwright · Actor', credits: 22, img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80&fit=crop&crop=face', initials: 'DR' },
];

const disciplines = ['All', 'Writers', 'Directors', 'Actors', 'Light', 'Set', 'Musicians'];
const discColors: Record<string, string> = { All: 'var(--gold)', Writers: '#2AADA0', Directors: 'var(--gold)', Actors: '#E8A0A0', Light: '#FAC775', Set: '#9FD870', Musicians: '#C0A0E8' };

export default function ArtistsPage() {
  return (
    <PageLayout>
      <style>{`
        .artists-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:1rem}
        .artist-card{background:var(--card-bg);border:var(--border-thin);cursor:pointer;transition:.2s;overflow:hidden;position:relative;text-decoration:none;display:block;color:inherit}
        .artist-card:hover{border-color:var(--card-hover);transform:translateY(-3px);text-decoration:none}
        .artist-photo{width:100%;aspect-ratio:3/4;position:relative;overflow:hidden}
        .artist-photo img{width:100%;height:100%;object-fit:cover;object-position:top center;transition:transform .35s ease;display:block}
        .artist-card:hover .artist-photo img{transform:scale(1.04)}
        .artist-photo-fallback{width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:2.5rem;font-weight:600;color:rgba(255,255,255,.35)}
        .artist-overlay{position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(10,7,3,.88) 100%);opacity:0;transition:opacity .25s;display:flex;flex-direction:column;justify-content:flex-end;padding:.75rem}
        .artist-card:hover .artist-overlay{opacity:1}
        .artist-overlay-name{font-family:'Playfair Display',serif;font-size:.9rem;color:var(--text-primary);margin-bottom:.15rem}
        .artist-overlay-disc{font-size:.58rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}
        .artist-info{padding:.55rem .65rem .65rem;border-top:var(--border-thin)}
        .artist-name{font-family:'Playfair Display',serif;font-size:.85rem;margin-bottom:.12rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .artist-discipline{font-size:.58rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}
        .disc-btn{font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;padding:.28rem .75rem;border:var(--border-thin);background:transparent;color:var(--text-muted);cursor:pointer;font-family:'Jost',sans-serif;transition:.15s;display:flex;align-items:center;gap:.35rem}
        .disc-btn:hover,.disc-btn.active{border-color:var(--gold);color:var(--gold);background:rgba(201,168,76,.06)}
        .disc-dot{width:6px;height:6px;flex-shrink:0;border-radius:50%}
        @media(max-width:1100px){.artists-grid{grid-template-columns:repeat(4,1fr)}}
        @media(max-width:768px){.artists-grid{grid-template-columns:repeat(3,1fr)}}
        @media(max-width:480px){.artists-grid{grid-template-columns:repeat(2,1fr)}}
      `}</style>

      <div className="page-title">Artists</div>
      <div className="page-subtitle">Writers, directors, actors, designers &amp; musicians of Nepali theatre</div>

      <div className="filter-bar" style={{ flexWrap: 'wrap', marginBottom: '1.35rem' }}>
        {disciplines.map(d => (
          <button key={d} className={`disc-btn${d === 'All' ? ' active' : ''}`}>
            <div className="disc-dot" style={{ background: discColors[d] || 'var(--gold)' }}></div>
            {d}
          </button>
        ))}
      </div>

      <div className="sec-title">Actors</div>
      <div className="artists-grid" style={{ marginBottom: '2rem' }}>
        {actors.map(a => (
          <Link key={a.name} href="/artist" className="artist-card">
            <div className="artist-photo">
              {a.img ? <img src={a.img} alt={a.name} /> : <div className="artist-photo-fallback p1">{a.initials}</div>}
              <div className="artist-overlay">
                <div className="artist-overlay-name">{a.name}</div>
                <div className="artist-overlay-disc">{a.disc} · {a.credits} credits</div>
              </div>
            </div>
            <div className="artist-info">
              <div className="artist-name">{a.name}</div>
              <div className="artist-discipline">{a.disc}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="sec-title">Directors</div>
      <div className="artists-grid" style={{ marginBottom: '2rem' }}>
        {directors.map(a => (
          <Link key={a.name} href="/artist" className="artist-card">
            <div className="artist-photo">
              <img src={a.img} alt={a.name} />
              <div className="artist-overlay">
                <div className="artist-overlay-name">{a.name}</div>
                <div className="artist-overlay-disc">{a.disc} · {a.credits} credits</div>
              </div>
            </div>
            <div className="artist-info">
              <div className="artist-name">{a.name}</div>
              <div className="artist-discipline">{a.disc}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="sec-title">Playwrights &amp; Writers</div>
      <div className="artists-grid">
        {writers.map(a => (
          <Link key={a.name} href="/artist" className="artist-card">
            <div className="artist-photo">
              <img src={a.img} alt={a.name} />
              <div className="artist-overlay">
                <div className="artist-overlay-name">{a.name}</div>
                <div className="artist-overlay-disc">{a.disc} · {a.credits} credits</div>
              </div>
            </div>
            <div className="artist-info">
              <div className="artist-name">{a.name}</div>
              <div className="artist-discipline">{a.disc}</div>
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
