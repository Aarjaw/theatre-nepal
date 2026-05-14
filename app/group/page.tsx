import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';

export const metadata: Metadata = { title: 'Shilpee Theatre Company — Theatre in Nepal' };

export default function GroupPage() {
  return (
    <PageLayout>
      <style>{`
        .group-hero-pg{position:relative;overflow:hidden;height:220px;display:flex;align-items:flex-end;margin:-1.5rem -1.5rem 0}
        .group-hero-overlay-pg{position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,7,3,.95) 30%,rgba(10,7,3,.15))}
        .group-hero-inner-pg{position:relative;padding:1.5rem 2rem;width:100%;display:flex;align-items:flex-end;gap:1.5rem}
        .group-monogram-lg{width:80px;height:80px;border:var(--border);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:600;color:rgba(201,168,76,.5);flex-shrink:0;background:rgba(8,5,2,.8)}
        .group-title-pg{font-family:'Playfair Display',serif;font-size:2.2rem;font-weight:700;line-height:1.05;margin-bottom:.18rem}
        .group-subtitle-pg{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1rem;color:var(--prose-color)}
        .member-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.9rem}
        .member-card{background:var(--card-bg);border:var(--border-thin);padding:.9rem;cursor:pointer;transition:.2s;display:flex;align-items:center;gap:.75rem;text-decoration:none;color:inherit}
        .member-card:hover{border-color:rgba(201,168,76,.4);transform:translateY(-1px);text-decoration:none}
        .member-ava{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:500;flex-shrink:0;border:1px solid rgba(201,168,76,.25)}
        .member-name{font-size:.82rem;font-weight:500;margin-bottom:.12rem;transition:.15s}
        .member-card:hover .member-name{color:var(--gold)}
        .member-role{font-size:.62rem;color:var(--text-secondary)}
        @media(max-width:768px){.member-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:480px){.member-grid{grid-template-columns:1fr}.group-hero-pg{height:180px;margin:-1rem -1rem 0}.group-title-pg{font-size:1.6rem}}
      `}</style>

      <div className="group-hero-pg">
        <img src="https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=900&q=80&fit=crop" alt="Shilpee Theatre Company" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />
        <div className="group-hero-overlay-pg"></div>
        <div className="group-hero-inner-pg">
          <div className="group-monogram-lg">STC</div>
          <div>
            <div style={{ fontSize: '.58rem', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--gold)', border: '1px solid rgba(201,168,76,.35)', display: 'inline-block', padding: '.12rem .5rem', marginBottom: '.45rem' }}>Established Company</div>
            <div className="group-title-pg">Shilpee Theatre Company</div>
            <div className="group-subtitle-pg">शिल्पी थिएटर कम्पनी &nbsp;·&nbsp; Est. 2040 BS &nbsp;·&nbsp; Battisputali, Kathmandu</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 0, border: 'var(--border-thin)', background: 'var(--surface)', marginBottom: '2rem', marginTop: '1.5rem', overflow: 'hidden' }}>
        {[['42', 'Years Active'], ['380+', 'Productions'], ['24', 'Members'], ['3', 'Generations Trained'], ['Shilpee', 'Awards'], ['International', 'Tours']].map(([n, l]) => (
          <div key={l} style={{ flex: 1, padding: '.8rem 1rem', borderRight: 'var(--border-thin)', textAlign: 'center' }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.25rem', color: 'var(--gold)' }}>{n}</div>
            <div style={{ fontSize: '.57rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginTop: '.15rem' }}>{l}</div>
          </div>
        ))}
      </div>

      <div className="grid-main-side">
        <div>
          <div className="content-block">
            <div className="sec-head">About the Company</div>
            <div className="prose">
              <p>Shilpee Theatre Company was established in 2040 BS by Sunil Pokhrel as a small performing ensemble in Battisputali, Kathmandu. What began as a group of seven artists committed to an ensemble practice has grown into Nepal's most acclaimed and long-standing theatre company.</p>
              <p>The company's approach is rooted in the Stanislavski tradition — character-based, psychologically grounded — but inflected with a distinctly Nepali sensibility shaped by the Maoist war, urbanisation, caste politics, and the vast gap between city and countryside. Their work is realist without being naturalist, deeply specific to Nepal without being provincial.</p>
              <p>Shilpee runs an intensive training residency programme: artists live and work at the theatre for one to three years, creating productions while receiving comprehensive training in acting, physical theatre, voice, and design. Over four decades, 65 artists have come through the residency.</p>
            </div>
          </div>

          <div className="content-block">
            <div className="sec-head">Company Members</div>
            <div className="member-grid">
              {[
                { initials: 'SP', name: 'Sunil Pokhrel', role: 'Founder & Artistic Director', bg: 'rgba(60,20,5,.5)', color: '#D8906A' },
                { initials: 'PG', name: 'Prakash Gurung', role: 'Actor & Playwright', bg: 'rgba(139,26,26,.3)', color: '#E8A0A0' },
                { initials: 'SM', name: 'Sujata Maharjan', role: 'Actor, Resident Company', bg: 'rgba(14,30,60,.5)', color: '#70A8D8' },
                { initials: 'MD', name: 'Mina Dangol', role: 'Costume Designer', bg: 'rgba(40,5,40,.4)', color: '#C870D8' },
                { initials: 'BA', name: 'Bikram Adhikari', role: 'Lighting & Technical Director', bg: 'rgba(5,30,40,.4)', color: '#70C8D8' },
                { initials: 'RH', name: 'Rajesh Hamal', role: 'Director, Associate Artist', bg: 'rgba(30,40,5,.4)', color: '#A8D870' },
              ].map(m => (
                <Link key={m.name} href="/artist" className="member-card">
                  <div className="member-ava" style={{ background: m.bg, color: m.color }}>{m.initials}</div>
                  <div><div className="member-name">{m.name}</div><div className="member-role">{m.role}</div></div>
                </Link>
              ))}
            </div>
          </div>

          <div className="content-block">
            <div className="sec-head">Recent Productions</div>
            {[
              { title: 'Seto Bagh', year: '2082', dir: 'Rajesh Hamal', status: 'Now Showing', grad: 'p4', img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=420&q=80&fit=crop' },
              { title: 'Chhaya', year: '2078', dir: 'Sunil Pokhrel', status: '24 performances', grad: 'p9', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=420&q=80&fit=crop' },
              { title: 'Mutu', year: '2077', dir: 'Sunil Pokhrel', status: '41 performances', grad: 'p1', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=420&q=80&fit=crop' },
            ].map(p => (
              <Link key={p.title} href="/play" style={{ display: 'flex', gap: '.75rem', padding: '.6rem 0', borderBottom: 'var(--border-thin)', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
                <div className={`${p.grad}`} style={{ width: 36, aspectRatio: '2/3', flexShrink: 0, border: 'var(--border-thin)', position: 'relative', overflow: 'hidden' }}>
                  <img src={p.img} alt={p.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .5 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '.82rem', fontWeight: 500, fontFamily: "'Playfair Display',serif" }}>{p.title}</div>
                  <div style={{ fontSize: '.62rem', color: 'var(--text-secondary)' }}>Dir. {p.dir} · {p.status}</div>
                </div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '.82rem', color: 'var(--text-secondary)', flexShrink: 0 }}>{p.year}</div>
              </Link>
            ))}
          </div>
        </div>

        <div className="sidebar-sticky">
          <div className="side-card">
            <div className="side-title">Group Details</div>
            {[['Founded', '2040 BS'], ['Base', 'Battisputali, Kathmandu'], ['Type', 'Ensemble / Training Company'], ['Venue', 'Shilpee Theatre'], ['Artistic Director', 'Sunil Pokhrel'], ['Members', '24 (12 resident)']].map(([l, v]) => (
              <div key={l} className="info-row"><span className="info-label">{l}</span><span className="info-val">{v}</span></div>
            ))}
          </div>
          <div className="side-card">
            <div className="side-title">Now Showing</div>
            <Link href="/play" style={{ display: 'flex', gap: '.6rem', textDecoration: 'none', color: 'inherit', paddingTop: '.3rem' }}>
              <div className="p4" style={{ width: 40, aspectRatio: '2/3', flexShrink: 0, border: 'var(--border-thin)' }}>
                <div className="poster-art" style={{ fontSize: '.55rem', padding: '.2rem' }}>SB</div>
              </div>
              <div><div style={{ fontSize: '.82rem', fontWeight: 500 }}>Seto Bagh</div><div style={{ fontSize: '.62rem', color: 'var(--teal)' }}>Showing until Apr 25</div></div>
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
