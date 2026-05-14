import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';

export const metadata: Metadata = { title: 'Shilpee Theatre — Theatre in Nepal' };

export default function TheatreHousePage() {
  return (
    <PageLayout>
      <style>{`
        .house-banner{background:linear-gradient(160deg,#1A2C0E,#3D5C0E);height:200px;position:relative;overflow:hidden;display:flex;align-items:flex-end;margin:-1.5rem -1.5rem 0}
        .house-banner-overlay{position:absolute;inset:0;background:linear-gradient(0deg,rgba(15,10,5,.92) 30%,rgba(15,10,5,.2))}
        .house-banner-inner{position:relative;padding:1.5rem 2rem;width:100%}
        .house-title{font-family:'Playfair Display',serif;font-size:2.5rem;font-weight:700;line-height:1;margin-bottom:.2rem}
        .house-subtitle{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.1rem;color:var(--prose-color)}
        .stat-strip{display:flex;gap:0;border:var(--border-thin);background:var(--surface);margin-bottom:2rem;overflow:hidden;margin-top:1.5rem}
        .stat-cell{flex:1;padding:.8rem 1rem;border-right:var(--border-thin);text-align:center}
        .stat-cell:last-child{border-right:none}
        .stat-cell .n{font-family:'Playfair Display',serif;font-size:1.3rem;color:var(--gold)}
        .stat-cell .l{font-size:.58rem;letter-spacing:.1em;text-transform:uppercase;color:var(--text-secondary);margin-top:.15rem}
        .team-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
        .team-card{background:var(--card-bg);border:var(--border-thin);padding:1rem;cursor:pointer;transition:.2s;text-decoration:none;display:block;color:inherit}
        .team-card:hover{border-color:rgba(201,168,76,.4);text-decoration:none}
        .team-ava{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:500;margin-bottom:.65rem;border:1px solid rgba(201,168,76,.25)}
        .team-name{font-size:.85rem;font-weight:500;margin-bottom:.15rem;font-family:'Playfair Display',serif}
        .team-role{font-size:.65rem;color:var(--text-secondary)}
        .past-item{display:flex;gap:.75rem;padding:.6rem 0;border-bottom:var(--border-thin);align-items:center;cursor:pointer;transition:.15s;text-decoration:none;color:inherit}
        .past-item:last-child{border-bottom:none}
        .past-item:hover .past-name{color:var(--gold)}
        .past-poster{width:36px;aspect-ratio:2/3;flex-shrink:0;border:var(--border-thin);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:.48rem;font-style:italic;color:rgba(255,255,255,.85);text-align:center;position:relative;overflow:hidden}
        .past-name{font-size:.82rem;font-weight:500;transition:.15s}
        .past-meta{font-size:.62rem;color:var(--text-secondary)}
        .past-year{font-family:'Playfair Display',serif;font-size:.82rem;color:var(--text-secondary);margin-left:auto;flex-shrink:0}
        @media(max-width:900px){.team-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:480px){.house-banner{height:160px;margin:-1rem -1rem 0}.house-banner-inner{padding:1rem}.house-title{font-size:1.8rem}.stat-strip{flex-wrap:wrap}.stat-cell{min-width:33%}}
      `}</style>

      <div className="house-banner">
        <img src="https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=900&q=80&fit=crop" alt="Shilpee Theatre" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />
        <div className="house-banner-overlay"></div>
        <div className="house-banner-inner">
          <div style={{ fontSize: '.6rem', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.5rem', border: '1px solid rgba(201,168,76,.35)', display: 'inline-block', padding: '.12rem .5rem' }}>Theatre House</div>
          <div className="house-title">Shilpee Theatre</div>
          <div className="house-subtitle">शिल्पी थिएटर &nbsp;—&nbsp; Battisputali, Kathmandu</div>
        </div>
      </div>

      <div className="stat-strip">
        {[['42', 'Years Active'], ['380+', 'Productions'], ['200', 'Capacity'], ['4.7 ★', 'Audience Rating'], ['2', 'Active Stages'], ['65+', 'Artists Trained']].map(([n, l]) => (
          <div key={l} className="stat-cell"><div className="n">{n}</div><div className="l">{l}</div></div>
        ))}
      </div>

      <div className="grid-main-side">
        <div>
          <div className="content-block">
            <div className="sec-head">About</div>
            <div className="prose">
              <p>Shilpee Theatre was established in 2040 BS as a small performance space in Battisputali, Kathmandu. What began as a converted warehouse has grown into Nepal's most celebrated theatre venue — a complex of two stages, rehearsal studios, a library of Nepali dramatic texts, and a training programme that has shaped the country's theatrical landscape for four decades.</p>
              <p>The theatre is synonymous with its founding director Sunil Pokhrel, whose ensemble-based approach — rooted in the Stanislavski tradition but inflected with a distinctly Nepali sensibility — has trained three generations of performers, writers, and designers. Alumni include Dayahang Rai, Prakash Gurung, Sujata Maharjan, and playwright Pramila Rai.</p>
              <p>Shilpee runs two programmes: its main stage season (five to six productions per year) and its studio series, which platforms new and experimental work by emerging artists. Its annual Shilpee Awards are regarded as the country's most authoritative recognition in theatre.</p>
            </div>
          </div>

          <div className="content-block">
            <div className="sec-head">Currently Showing</div>
            <div className="grid-4" style={{ marginBottom: '1rem' }}>
              {[{ title: 'Seto Bagh', grad: 'p4' }, { title: 'Chhaya', grad: 'p9' }].map(p => (
                <Link key={p.title} href="/play" className="card" style={{ textDecoration: 'none' }}>
                  <div className={`poster-ph ${p.grad}`} style={{ aspectRatio: '2/3' }}>
                    <div className="poster-art">{p.title}</div>
                  </div>
                  <div className="play-info">
                    <div className="play-name">{p.title}</div>
                    <div className="stars" style={{ fontSize: '.72rem' }}>★★★★★</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="content-block">
            <div className="sec-head">Resident Artists &amp; Leadership</div>
            <div className="team-grid">
              {[
                { initials: 'SP', name: 'Sunil Pokhrel', role: 'Founder & Artistic Director', bg: 'rgba(60,20,5,.5)', color: '#D8906A' },
                { initials: 'PG', name: 'Prakash Gurung', role: 'Actor & Playwright, Resident Artist', bg: 'rgba(139,26,26,.3)', color: '#E8A0A0' },
                { initials: 'SM', name: 'Sujata Maharjan', role: 'Actor, Resident Company', bg: 'rgba(14,30,60,.5)', color: '#70A8D8' },
                { initials: 'MD', name: 'Mina Dangol', role: 'Costume Designer, Head of Design', bg: 'rgba(40,5,40,.4)', color: '#C870D8' },
                { initials: 'BA', name: 'Bikram Adhikari', role: 'Lighting Design, Technical Director', bg: 'rgba(5,30,40,.4)', color: '#70C8D8' },
                { initials: 'RH', name: 'Rajesh Hamal', role: 'Director, Associate Artist', bg: 'rgba(30,40,5,.4)', color: '#A8D870' },
              ].map(m => (
                <Link key={m.name} href="/artist" className="team-card">
                  <div className="team-ava" style={{ background: m.bg, color: m.color }}>{m.initials}</div>
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="content-block">
            <div className="sec-head">Production Archive</div>
            {[
              { title: 'Seto Bagh', meta: 'Dir. Rajesh Hamal · Currently Showing', year: '2082', grad: 'p4', img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=420&q=80&fit=crop' },
              { title: 'Chhaya', meta: 'Dir. Sunil Pokhrel · 24 performances', year: '2078', grad: 'p9', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=420&q=80&fit=crop' },
              { title: 'Mutu', meta: 'Dir. Sunil Pokhrel · 41 performances', year: '2077', grad: 'p1', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=420&q=80&fit=crop' },
              { title: 'Pashupati Prasad', meta: 'Dir. Rajesh Hamal · 55 performances', year: '2073', grad: 'p2', img: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=420&q=80&fit=crop' },
            ].map(p => (
              <Link key={p.title} href="/play" className="past-item">
                <div className={`past-poster ${p.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
                  <img src={p.img} alt={p.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .5 }} />
                  <div style={{ position: 'relative', zIndex: 1, fontFamily: "'Playfair Display',serif", fontStyle: 'italic', fontSize: '.5rem', color: 'rgba(255,255,255,.85)', textAlign: 'center', padding: '.2rem' }}>{p.title}</div>
                </div>
                <div>
                  <div className="past-name">{p.title}</div>
                  <div className="past-meta">{p.meta}</div>
                </div>
                <div className="past-year">{p.year}</div>
              </Link>
            ))}
            <div style={{ marginTop: '.9rem' }}><a href="#" style={{ fontSize: '.68rem', color: 'var(--text-secondary)', letterSpacing: '.06em' }}>View full archive (380 productions) →</a></div>
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="sidebar-sticky">
          <div className="side-card">
            <div className="side-title">Venue Details</div>
            {[['Address', 'Battisputali, Kathmandu'], ['Main Stage', '200 seats, Proscenium'], ['Studio Stage', '60 seats, Black Box'], ['Founded', '2040 BS'], ['Box Office Hours', '11am – 7pm daily'], ['Phone', '01-4xxxxxx'], ['Accessibility', 'Wheelchair accessible']].map(([l, v]) => (
              <div key={l} className="info-row"><span className="info-label">{l}</span><span className="info-val">{v}</span></div>
            ))}
          </div>

          <div className="side-card">
            <div className="side-title">Upcoming at Shilpee</div>
            {[{ dates: 'Apr 12–25', title: 'Seto Bagh', times: '3:00 PM & 6:30 PM' }, { dates: 'Apr 18–20', title: 'Chhaya', times: 'Studio Stage · 6:00 PM' }, { dates: 'May 10', title: 'New Work — Untitled', times: 'Preview · Studio Stage' }].map(e => (
              <div key={e.title} style={{ padding: '.55rem 0', borderBottom: 'var(--border-thin)' }}>
                <div style={{ fontSize: '.58rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.18rem' }}>{e.dates}</div>
                <div style={{ fontSize: '.82rem', fontWeight: 500 }}>{e.title}</div>
                <div style={{ fontSize: '.63rem', color: 'var(--text-secondary)' }}>{e.times}</div>
              </div>
            ))}
          </div>

          <div className="side-card" style={{ padding: 0, overflow: 'hidden' }}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d883.9!2d85.3414!3d27.7041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19915b524c7d%3A0x6813b06f50a7bb30!2sBattisputali%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1680000000000" width="100%" height="195" style={{ border: 0, display: 'block', filter: 'grayscale(1) contrast(1.05) brightness(0.8)' }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            <div style={{ padding: '.6rem .85rem', display: 'flex', gap: '.5rem', borderTop: 'var(--border-thin)' }}>
              <a href="https://maps.google.com/?q=Battisputali+Kathmandu" target="_blank" rel="noopener" style={{ flex: 1, textAlign: 'center', fontSize: '.62rem', letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', border: 'var(--border-thin)', padding: '.32rem .5rem', textDecoration: 'none' }}>Open Map</a>
              <a href="https://maps.google.com/maps/dir//Battisputali+Kathmandu" target="_blank" rel="noopener" style={{ flex: 1, textAlign: 'center', fontSize: '.62rem', letterSpacing: '.08em', textTransform: 'uppercase', background: 'var(--crimson)', color: 'var(--text-primary)', border: 'none', padding: '.32rem .5rem', textDecoration: 'none' }}>Directions</a>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
