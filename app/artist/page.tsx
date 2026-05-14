import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Prakash Gurung — Theatre in Nepal' };

const timeline = [
  { year: '2082', title: 'Seto Bagh', role: 'Rajan Karki (Actor)', type: 'a', venue: 'Shilpee Theatre', status: 'Showing' },
  { year: '2081', title: 'Aago', role: 'Playwright · Lead Actor', type: 'both', venue: 'Gurukul', perf: '28 performances' },
  { year: '2080', title: 'Thito', role: 'Biraj Thapa (Actor)', type: 'a', venue: 'Mandala Theatre', perf: '19 performances' },
  { year: '2079', title: 'Paral Ko Aago', role: 'Suresh (Actor)', type: 'a', venue: 'Shilpee Theatre', perf: '34 performances' },
  { year: '2078', title: 'Chhaya', role: 'Playwright', type: 'w', venue: 'Shilpee Theatre', perf: '24 performances' },
  { year: '2077', title: 'Mutu', role: 'Dev Prasad (Actor)', type: 'a', venue: 'Shilpee Theatre', perf: '41 performances' },
];

export default function ArtistPage() {
  return (
    <>
      <style>{`
        :root{--actor-accent:#C9A84C;--writer-accent:#2AADA0}
        .hero-band{height:5px;background:linear-gradient(90deg,var(--actor-accent) 50%,var(--writer-accent) 50%)}
        .profile-hero{background:rgba(8,5,2,.98);border-bottom:var(--border-thin);padding:2.5rem 0}
        .profile-hero-inner{max-width:1100px;margin:0 auto;padding:0 2rem;display:flex;gap:2.5rem;align-items:flex-start}
        .portrait{width:200px;height:256px;border:var(--border);flex-shrink:0;position:relative;overflow:hidden}
        .portrait img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.7}
        .hero-text{flex:1}
        .artist-name-xl{font-family:'Playfair Display',serif;font-size:2.5rem;font-weight:700;line-height:1.05;margin-bottom:.18rem;color:var(--text-primary)}
        .dual-tag{display:inline-flex;margin-bottom:.75rem;border:var(--border);overflow:hidden}
        .dual-tag-half{font-size:.56rem;letter-spacing:.14em;text-transform:uppercase;padding:.18rem .65rem;font-weight:500}
        .dual-tag-half.a{background:rgba(201,168,76,.1);color:var(--actor-accent)}
        .dual-tag-half.w{background:rgba(42,173,160,.08);color:var(--writer-accent);border-left:1px solid rgba(201,168,76,.2)}
        .dual-stats{display:grid;grid-template-columns:1fr 1px 1fr;gap:0;margin-bottom:1.1rem;border:var(--border-thin)}
        .ds-half{padding:.65rem .9rem}
        .ds-half.a{background:rgba(201,168,76,.04)}
        .ds-half.w{background:rgba(42,173,160,.03)}
        .ds-divider{background:rgba(201,168,76,.2)}
        .ds-lbl{font-size:.56rem;letter-spacing:.12em;text-transform:uppercase;margin-bottom:.28rem;display:flex;align-items:center;gap:.4rem}
        .ds-row{display:flex;gap:1rem}
        .ds-item .n{font-family:'Playfair Display',serif;font-size:1.2rem;line-height:1}
        .ds-item .n.a{color:var(--actor-accent)}.ds-item .n.w{color:var(--writer-accent)}
        .ds-item .l{font-size:.57rem;letter-spacing:.06em;color:var(--text-secondary);margin-top:.08rem}
        .bio-text{font-family:'Cormorant Garamond',serif;font-size:1.05rem;line-height:1.82;color:var(--prose-color)}
        .tl-item{display:flex;gap:0;margin-bottom:.08rem;position:relative}
        .tl-year-col{width:50px;flex-shrink:0;padding-top:.82rem;text-align:right;padding-right:.85rem}
        .tl-year{font-family:'Playfair Display',serif;font-size:.8rem;color:var(--text-secondary)}
        .tl-line-col{width:24px;flex-shrink:0;display:flex;flex-direction:column;align-items:center;padding-top:.85rem}
        .tl-dot{width:10px;height:10px;flex-shrink:0;border:1px solid rgba(201,168,76,.4);position:relative;z-index:1}
        .tl-dot.a{background:rgba(201,168,76,.3);border-color:var(--actor-accent)}
        .tl-dot.w{background:rgba(42,173,160,.25);border-color:var(--writer-accent)}
        .tl-dot.both{background:linear-gradient(135deg,rgba(201,168,76,.4) 50%,rgba(42,173,160,.3) 50%);border-color:var(--gold)}
        .tl-vline{width:1px;flex:1;background:rgba(201,168,76,.1);margin-top:2px}
        .tl-content{flex:1;padding:.68rem 0 .75rem .6rem;border-bottom:1px solid rgba(201,168,76,.08)}
        .tl-item:last-child .tl-content{border-bottom:none}.tl-item:last-child .tl-vline{display:none}
        .tl-title{font-size:.87rem;font-weight:500;margin-bottom:.14rem;font-family:'Playfair Display',serif;color:var(--text-primary)}
        .tl-role{font-size:.7rem;font-style:italic;margin-bottom:.18rem}
        .tl-role.a{color:rgba(201,168,76,.7)}.tl-role.w{color:rgba(42,173,160,.8)}.tl-role.both{color:var(--text-secondary)}
        .tl-meta-row{font-size:.62rem;color:var(--text-muted);display:flex;gap:.55rem;flex-wrap:wrap;align-items:center}
        .press-item{border-left:2px solid rgba(201,168,76,.3);padding-left:1rem;margin-bottom:1rem}
        .press-item:last-child{margin-bottom:0}
        .press-quote{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.03rem;line-height:1.75;color:rgba(245,240,232,.68);margin-bottom:.3rem}
        .press-source{font-size:.62rem;letter-spacing:.07em;color:var(--text-secondary)}
        .collab-item{display:flex;align-items:center;gap:.65rem;padding:.5rem 0;border-bottom:var(--border-thin);cursor:pointer;transition:.15s;text-decoration:none;color:inherit}
        .collab-item:last-child{border-bottom:none}
        .collab-item:hover .collab-name{color:var(--gold)}
        .collab-ava{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.65rem;font-weight:500;flex-shrink:0;border:1px solid rgba(201,168,76,.25)}
        .collab-name{font-size:.76rem;font-weight:500;transition:.15s}
        .collab-note{font-size:.6rem;color:var(--text-secondary)}
        @media(max-width:768px){.profile-hero-inner{flex-direction:column;gap:1.5rem}.portrait{width:160px;height:205px}}
      `}</style>

      <div className="page-body" id="page-body">
        <div className="content" style={{ padding: 0 }}>

          <div className="hero-band"></div>
          <div className="profile-hero">
            <div className="profile-hero-inner">
              <div className="portrait">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80&fit=crop&crop=face" alt="Prakash Gurung" />
              </div>
              <div className="hero-text">
                <div className="dual-tag">
                  <div className="dual-tag-half a">Actor</div>
                  <div className="dual-tag-half w">Playwright</div>
                </div>
                <div className="artist-name-xl">Prakash Gurung</div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>प्रकाश गुरुङ &nbsp;·&nbsp; Pokhara-born, Kathmandu-based</div>

                <div className="dual-stats">
                  <div className="ds-half a">
                    <div className="ds-lbl"><div style={{ width: 5, height: 5, background: 'var(--actor-accent)', flexShrink: 0 }}></div>As Actor</div>
                    <div className="ds-row">
                      <div className="ds-item"><div className="n a">28</div><div className="l">Productions</div></div>
                      <div className="ds-item"><div className="n a">14</div><div className="l">Years active</div></div>
                      <div className="ds-item"><div className="n a">6</div><div className="l">Venues</div></div>
                    </div>
                  </div>
                  <div className="ds-divider"></div>
                  <div className="ds-half w">
                    <div className="ds-lbl"><div style={{ width: 5, height: 5, background: 'var(--writer-accent)', flexShrink: 0 }}></div>As Playwright</div>
                    <div className="ds-row">
                      <div className="ds-item"><div className="n w">6</div><div className="l">Plays written</div></div>
                      <div className="ds-item"><div className="n w">3</div><div className="l">Awards</div></div>
                      <div className="ds-item"><div className="n w">140+</div><div className="l">Performances</div></div>
                    </div>
                  </div>
                </div>

                <div className="hero-actions" style={{ display: 'flex', gap: '.65rem', flexWrap: 'wrap' }}>
                  <button className="btn-gold">+ Follow</button>
                  <button className="btn-outline" style={{ fontSize: '.65rem' }}>Share Profile</button>
                </div>
              </div>
            </div>
          </div>

          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem' }}>
            <div className="grid-main-side">
              <div>
                <div className="content-block">
                  <div className="sec-head">Biography</div>
                  <div className="bio-text">
                    <p>Prakash Gurung was born in Pokhara in 1988 and came to Kathmandu at eighteen to study, staying for the theatre. He trained at Gurukul under Sunil Pokhrel from 2006 to 2009, and has worked as a resident artist at Shilpee Theatre since 2012.</p>
                    <p>As an actor, Gurung is known for a quality of absolute stillness — the capacity to hold a scene's emotional weight without apparent effort, making the audience feel that they are watching something genuinely rather than performed. He works in close collaboration with directors and writers, and has originated roles in seventeen productions.</p>
                    <p>As a playwright, his work tends toward the spare and the specific: Nepali families navigating political upheaval, displacement, and the particular loneliness of people who have outlived the world they grew up in. His play Aago (2081 BS) — which he also performed — ran for 28 performances at Gurukul and won the Shilpee Award for Best New Play.</p>
                  </div>
                </div>

                <div className="content-block">
                  <div className="sec-head">Production Timeline</div>
                  <div style={{ marginBottom: '.75rem', fontSize: '.62rem', color: 'var(--text-secondary)', display: 'flex', gap: '1rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}><span style={{ width: 8, height: 8, background: 'var(--actor-accent)', display: 'inline-block', flexShrink: 0 }}></span>Actor</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}><span style={{ width: 8, height: 8, background: 'var(--writer-accent)', display: 'inline-block', flexShrink: 0 }}></span>Playwright</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}><span style={{ width: 8, height: 8, background: 'linear-gradient(135deg,var(--actor-accent) 50%,var(--writer-accent) 50%)', display: 'inline-block', flexShrink: 0 }}></span>Both</span>
                  </div>
                  {timeline.map((item, i) => (
                    <div key={i} className="tl-item">
                      <div className="tl-year-col"><div className="tl-year">{item.year}</div></div>
                      <div className="tl-line-col">
                        <div className={`tl-dot ${item.type}`}></div>
                        <div className="tl-vline"></div>
                      </div>
                      <div className="tl-content">
                        <div className="tl-title">{item.title}</div>
                        <div className={`tl-role ${item.type}`}>{item.role}</div>
                        <div className="tl-meta-row">
                          <span>{item.venue}</span>
                          {item.status && <span style={{ fontSize: '.57rem', padding: '.06rem .38rem', letterSpacing: '.08em', textTransform: 'uppercase', background: 'rgba(139,26,26,.35)', color: '#E8A0A0', border: '1px solid rgba(139,26,26,.5)' }}>{item.status}</span>}
                          {item.perf && <span>{item.perf}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="content-block">
                  <div className="sec-head">Press &amp; Critical Reception</div>
                  {[
                    { quote: "Gurung has that rarest of acting qualities: you believe him completely. Not in the way you believe someone who has studied a role, but in the way you believe weather — involuntarily, helplessly.", source: "Kantipur Post · April 2082" },
                    { quote: "As a playwright, Gurung writes loss the way a geologist writes rock: in layers, with patience, looking for what is underneath.", source: "Kathmandu Tribune · March 2081", type: 'w' },
                  ].map((p, i) => (
                    <div key={i} className={`press-item${p.type === 'w' ? ' w' : ''}`}>
                      <div className="press-quote">"{p.quote}"</div>
                      <div className="press-source">— {p.source}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sidebar-sticky">
                <div className="side-card">
                  <div className="side-title">Details</div>
                  {[['Based in', 'Kathmandu'], ['Training', 'Gurukul (2006–09)'], ['Company', 'Shilpee Theatre'], ['Active since', '2009'], ['Disciplines', 'Actor, Playwright']].map(([l, v]) => (
                    <div key={l} className="info-row"><span className="info-label">{l}</span><span className="info-val">{v}</span></div>
                  ))}
                </div>
                <div className="side-card">
                  <div className="side-title">Frequent Collaborators</div>
                  {[
                    { initials: 'RH', name: 'Rajesh Hamal', note: 'Director — 4 productions', bg: 'rgba(30,40,5,.4)', color: '#A8D870' },
                    { initials: 'PR', name: 'Pramila Rai', note: 'Playwright — 2 collaborations', bg: 'rgba(60,20,60,.4)', color: '#C8A0E8' },
                    { initials: 'SP', name: 'Sunil Pokhrel', note: 'Director — 3 productions', bg: 'rgba(60,20,5,.5)', color: '#D8906A' },
                  ].map(c => (
                    <Link key={c.name} href="/artist" className="collab-item">
                      <div className="collab-ava" style={{ background: c.bg, color: c.color }}>{c.initials}</div>
                      <div><div className="collab-name">{c.name}</div><div className="collab-note">{c.note}</div></div>
                    </Link>
                  ))}
                </div>
                <div className="side-card">
                  <div className="side-title">Currently In</div>
                  <Link href="/play" style={{ display: 'flex', gap: '.6rem', textDecoration: 'none', color: 'inherit', paddingTop: '.3rem' }}>
                    <div className="p4" style={{ width: 40, aspectRatio: '2/3', flexShrink: 0, border: 'var(--border-thin)', position: 'relative', overflow: 'hidden' }}>
                      <img src="https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=120&q=70&fit=crop" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .5 }} />
                    </div>
                    <div>
                      <div style={{ fontSize: '.82rem', fontWeight: 500 }}>Seto Bagh</div>
                      <div style={{ fontSize: '.62rem', color: 'var(--text-secondary)' }}>as Rajan Karki</div>
                      <div style={{ fontSize: '.6rem', color: 'var(--teal)', marginTop: '.12rem' }}>Showing until Apr 25</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
