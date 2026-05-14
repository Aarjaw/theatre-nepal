import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Seto Bagh — Theatre in Nepal' };

export default function PlayPage() {
  return (
    <>
      <style>{`
        .play-hero{background:linear-gradient(150deg,#1A2C0E 0%,#2A4010 60%,#3D5C0E 100%);position:relative;overflow:hidden}
        .play-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,7,3,.92) 0%,rgba(10,7,3,.55) 55%,rgba(10,7,3,.15) 100%)}
        .play-hero-inner{position:relative;z-index:1;display:flex;gap:2rem;padding:2rem 1.5rem;align-items:flex-start}
        .play-poster{width:160px;aspect-ratio:2/3;background:linear-gradient(160deg,#1A2C0E,#3D5C0E);border:var(--border);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:1rem;flex-shrink:0;position:relative;overflow:hidden}
        .play-poster img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.45;mix-blend-mode:luminosity}
        .play-poster-content{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:.4rem}
        .play-poster-bar{width:55%;height:1px;background:rgba(201,168,76,.45)}
        .play-poster-title{font-family:'Playfair Display',serif;font-size:1.5rem;font-style:italic;color:rgba(255,255,255,.85);text-align:center;line-height:1.2}
        .play-poster-sub{font-size:.52rem;letter-spacing:.15em;text-transform:uppercase;color:rgba(255,255,255,.35);font-family:'Jost',sans-serif}
        .hero-body{flex:1;min-width:0;padding-top:.25rem}
        .play-genre-tag{display:inline-block;font-size:.58rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);border:1px solid rgba(201,168,76,.4);padding:.14rem .52rem;margin-bottom:.65rem}
        .play-title-xl{font-family:'Playfair Display',serif;font-size:clamp(1.6rem,4vw,2.6rem);font-weight:700;line-height:1.1;margin-bottom:.18rem;color:var(--text-primary)}
        .play-subtitle-it{font-family:'Cormorant Garamond',serif;font-size:1rem;font-style:italic;color:var(--text-muted);margin-bottom:.85rem}
        .hero-meta-pills{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;margin-bottom:.85rem}
        .hero-pill{font-size:.62rem;letter-spacing:.07em;background:rgba(255,255,255,.08);border:1px solid rgba(201,168,76,.18);padding:.15rem .55rem;color:var(--prose-color)}
        .hero-rating{display:flex;align-items:baseline;gap:.5rem;margin-bottom:.8rem}
        .hero-rating-num{font-family:'Playfair Display',serif;font-size:1.75rem;color:var(--gold);line-height:1}
        .hero-rating-stars{color:var(--gold);font-size:.9rem;letter-spacing:.08em}
        .hero-rating-ct{font-size:.65rem;color:var(--text-muted);margin-left:.15rem}
        .hero-blurb{font-family:'Cormorant Garamond',serif;font-size:1rem;line-height:1.78;color:var(--prose-color);max-width:520px;margin-bottom:1.1rem}
        .hero-actions{display:flex;gap:.65rem;flex-wrap:wrap;align-items:center}
        .play-body{padding:1.5rem;max-width:1300px;margin:0 auto}
        .play-layout{display:grid;grid-template-columns:1fr 280px;gap:1.5rem;align-items:start}
        .show-row{display:flex;justify-content:space-between;align-items:center;padding:.55rem 0;border-bottom:1px solid rgba(201,168,76,.09)}
        .show-row:last-child{border-bottom:none}
        .show-date{font-size:.82rem;font-weight:500;color:var(--text-primary)}
        .show-times{display:flex;gap:.35rem;flex-wrap:wrap}
        .time-tag{font-size:.68rem;background:rgba(42,173,160,.1);color:var(--teal);border:1px solid rgba(42,173,160,.28);padding:.12rem .45rem}
        .credits-grid{display:grid;grid-template-columns:1fr 1fr;gap:0}
        .credit-row{display:flex;justify-content:space-between;align-items:baseline;padding:.45rem 0;border-bottom:1px solid rgba(201,168,76,.09);gap:.75rem}
        .credit-row:last-child{border-bottom:none}
        .credit-role{font-size:.62rem;letter-spacing:.09em;text-transform:uppercase;color:var(--text-secondary);flex-shrink:0}
        .credit-name{font-size:.78rem;color:var(--text-primary);text-align:right}
        .credit-name a{color:var(--text-primary);transition:.15s}
        .credit-name a:hover{color:var(--gold);text-decoration:none}
        .rating-bar-wrap{display:flex;gap:1.5rem;align-items:center;margin-bottom:1.1rem;padding-bottom:1rem;border-bottom:var(--border-thin)}
        .big-rating-num{font-family:'Playfair Display',serif;font-size:2.75rem;color:var(--gold);line-height:1;text-align:center}
        .big-stars{color:var(--gold);font-size:.85rem;letter-spacing:.08em;margin:.2rem 0;text-align:center}
        .big-ct{font-size:.6rem;color:var(--text-secondary);letter-spacing:.05em;text-align:center}
        .bar-row{display:flex;align-items:center;gap:.65rem;margin-bottom:.35rem}
        .bar-lbl{font-size:.6rem;color:var(--text-secondary);width:9px;flex-shrink:0}
        .bar-track{flex:1;height:3px;background:rgba(255,255,255,.1)}
        .bar-fill{height:100%;background:var(--gold)}
        .bar-pct{font-size:.6rem;color:var(--text-secondary);width:26px;text-align:right}
        .review-card{padding:.85rem 0;border-bottom:1px solid rgba(201,168,76,.1)}
        .review-card:first-child{padding-top:0}
        .review-card:last-child{border-bottom:none}
        .reviewer-row{display:flex;align-items:flex-start;justify-content:space-between;gap:.75rem;margin-bottom:.4rem}
        .reviewer-info{display:flex;align-items:center;gap:.55rem}
        .reviewer-name{font-size:.77rem;font-weight:500;color:var(--text-primary)}
        .reviewer-date{font-size:.6rem;color:var(--text-secondary)}
        .review-stars{color:var(--gold);font-size:.7rem;letter-spacing:.05em}
        .review-title{font-size:.86rem;font-weight:500;margin-bottom:.28rem;font-family:'Playfair Display',serif;color:var(--text-primary)}
        .review-text{font-family:'Cormorant Garamond',serif;font-size:.96rem;line-height:1.73;color:var(--prose-color)}
        .review-helpful{font-size:.6rem;color:var(--text-secondary);margin-top:.5rem;display:flex;gap:.7rem}
        .helpful-btn{background:transparent;border:none;color:var(--text-secondary);font-size:.6rem;cursor:pointer;font-family:'Jost',sans-serif;padding:0;transition:.15s}
        .helpful-btn:hover{color:var(--gold)}
        .cast-item{display:flex;align-items:center;gap:.6rem;padding:.42rem 0;border-bottom:var(--border-thin);cursor:pointer;transition:.15s}
        .cast-item:last-child{border-bottom:none}
        .cast-item:hover .cast-name{color:var(--gold)}
        .cast-ava{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.62rem;font-weight:500;flex-shrink:0;border:1px solid rgba(201,168,76,.25)}
        .cast-name{font-size:.76rem;font-weight:500;transition:.15s;color:var(--text-primary)}
        .cast-role{font-size:.62rem;color:var(--text-secondary)}
        .also-card{display:flex;gap:.6rem;padding:.5rem 0;border-bottom:var(--border-thin);cursor:pointer;transition:.15s;text-decoration:none}
        .also-card:last-child{border-bottom:none}
        .also-card:hover .also-name{color:var(--gold)}
        .also-poster{width:40px;aspect-ratio:2/3;flex-shrink:0;border:var(--border-thin);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-style:italic;font-size:.48rem;color:rgba(255,255,255,.85);position:relative;overflow:hidden}
        .also-name{font-size:.76rem;font-weight:500;margin-bottom:.1rem;transition:.15s;color:var(--text-primary)}
        .book-cta{background:var(--surface);border:var(--border-thin);padding:1.1rem;margin-bottom:1rem}
        .book-cta-title{font-family:'Playfair Display',serif;font-size:1rem;margin-bottom:.18rem;color:var(--text-primary)}
        .book-cta-sub{font-size:.65rem;color:var(--text-secondary);margin-bottom:.9rem}
        @media(max-width:900px){.play-layout{grid-template-columns:1fr}.credits-grid{grid-template-columns:1fr}.play-poster{width:130px}}
        @media(max-width:600px){.play-hero-inner{flex-direction:column;gap:1rem;padding:1.25rem 1rem}.play-poster{width:100%;max-width:200px;margin:0 auto}.play-body{padding:1rem}}
      `}</style>

      <div className="page-body" id="page-body">
        <div className="content" style={{ padding: 0 }}>

          {/* HERO */}
          <div className="play-hero">
            <div className="play-hero-inner">
              <div className="play-poster">
                <img src="https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400&q=80&fit=crop" alt="Seto Bagh" />
                <div className="play-poster-content">
                  <div className="play-poster-bar"></div>
                  <div className="play-poster-title">Seto<br />Bagh</div>
                  <div className="play-poster-sub">सेतो बाघ</div>
                  <div className="play-poster-bar"></div>
                  <div className="play-poster-sub">Shilpee · 2082</div>
                </div>
              </div>
              <div className="hero-body">
                <div className="play-genre-tag">Contemporary Drama</div>
                <h1 className="play-title-xl">Seto Bagh</h1>
                <div className="play-subtitle-it">सेतो बाघ — The White Tiger</div>
                <div className="hero-rating">
                  <div className="hero-rating-num">4.8</div>
                  <div>
                    <div className="hero-rating-stars">★★★★★</div>
                    <div className="hero-rating-ct">214 audience reviews</div>
                  </div>
                </div>
                <div className="hero-meta-pills">
                  <span className="hero-pill">1 hr 55 min</span>
                  <span className="hero-pill">Nepali</span>
                  <span className="hero-pill">16+</span>
                  <span className="hero-pill">Shilpee Theatre</span>
                </div>
                <p className="hero-blurb">A man returns to his ancestral village after two decades in Kathmandu. What he finds — and what finds him — unravels the myth of progress, identity, and belonging in a nation mid-transformation. Spare, precise, and quietly devastating.</p>
                <div className="hero-actions">
                  <button className="btn-primary">Book Tickets</button>
                  <button className="btn-outline">Share</button>
                  <button style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '.7rem', letterSpacing: '.08em', cursor: 'pointer', fontFamily: "'Jost',sans-serif", padding: '.4rem 0', transition: '.15s' }}>+ Watchlist</button>
                </div>
              </div>
            </div>
          </div>

          {/* BODY */}
          <div className="play-body">
            <div className="play-layout">
              <div>
                <div className="content-block">
                  <div className="sec-head">Synopsis</div>
                  <div className="prose">
                    <p>Rajan Karki, fifty-two, arrives at the bus park in Pokhara with one bag and a silence he has carried for twenty-three years. He left when the Maoist insurgency made staying impossible. Now, with his mother dying and his estranged brother selling the family land to a resort developer, he has no choice but to return.</p>
                    <p>What follows over five days and seven scenes is a meticulous excavation of a Nepali family — its wounds, its silences, its small cruelties and smaller kindnesses. The white tiger of the title is both real and mythological: the animal that, in local belief, walks between worlds, carrying the souls of the uncertain dead.</p>
                  </div>
                </div>

                <div className="content-block">
                  <div className="sec-head">Upcoming Performances</div>
                  {[
                    { date: 'Saturday, April 12', times: ['3:00 PM', '6:30 PM'] },
                    { date: 'Sunday, April 13', times: ['3:00 PM', '6:30 PM'] },
                    { date: 'Friday, April 18', times: ['3:00 PM', '6:30 PM'] },
                    { date: 'Friday, April 25', times: ['6:30 PM'] },
                  ].map(s => (
                    <div key={s.date} className="show-row">
                      <div className="show-date">{s.date}</div>
                      <div className="show-times">{s.times.map(t => <span key={t} className="time-tag">{t}</span>)}</div>
                    </div>
                  ))}
                  <div style={{ fontSize: '.68rem', color: 'var(--text-secondary)', marginTop: '.85rem', display: 'flex', alignItems: 'center', gap: '.4rem' }}>
                    <span style={{ width: 5, height: 5, background: 'var(--gold)', display: 'inline-block', flexShrink: 0 }}></span>
                    Shilpee Theatre, Battisputali, Kathmandu &nbsp;·&nbsp; <a href="#">Get Directions</a>
                  </div>
                </div>

                <div className="content-block">
                  <div className="sec-head">Writer's Note</div>
                  <blockquote>"I wrote the first draft of Seto Bagh in a room in Thamel, listening to the street outside and thinking about a village I had not visited in eleven years. The play is not autobiography. But the distance is."</blockquote>
                  <div className="prose" style={{ marginTop: '.85rem' }}><p>This play began with a single image: a man standing at a bus stop, unable to board. Not because there was no bus, but because he could not remember which direction was home.</p></div>
                  <div style={{ fontSize: '.68rem', color: 'var(--text-secondary)', marginTop: '.85rem' }}>— Pramila Rai, Playwright</div>
                </div>

                <div className="content-block">
                  <div className="sec-head">Full Credits</div>
                  <div className="credits-grid">
                    <div>
                      {[['Written by', 'Pramila Rai'], ['Directed by', 'Rajesh Hamal'], ['Produced by', 'Shilpee Theatre'], ['Set Design', 'Anita Shrestha'], ['Lighting Design', 'Bikram Adhikari'], ['Sound Design', 'Kiran Bajracharya']].map(([role, name]) => (
                        <div key={role} className="credit-row"><span className="credit-role">{role}</span><span className="credit-name">{name}</span></div>
                      ))}
                    </div>
                    <div>
                      {[['Costume Design', 'Mina Dangol'], ['Stage Manager', 'Ravi Maharjan'], ['Dramaturgy', 'Alisha Karki'], ['Original Music', 'Nabin Subba'], ['Movement Coach', 'Deepa Lama'], ['Photography', 'Suresh Pun']].map(([role, name]) => (
                        <div key={role} className="credit-row"><span className="credit-role">{role}</span><span className="credit-name">{name}</span></div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="content-block">
                  <div className="sec-head">Audience Reviews</div>
                  <div className="rating-bar-wrap">
                    <div>
                      <div className="big-rating-num">4.8</div>
                      <div className="big-stars">★★★★★</div>
                      <div className="big-ct">214 reviews</div>
                    </div>
                    <div style={{ flex: 1 }}>
                      {[['5', '78%'], ['4', '15%'], ['3', '5%'], ['2', '1%'], ['1', '1%']].map(([lbl, pct]) => (
                        <div key={lbl} className="bar-row">
                          <span className="bar-lbl">{lbl}</span>
                          <div className="bar-track"><div className="bar-fill" style={{ width: pct }}></div></div>
                          <span className="bar-pct">{pct}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {[
                    { initials: 'SK', name: 'Samiksha K.', date: 'April 6, 2082 · Verified Ticket', stars: '★★★★★', title: 'The most honest Nepali play I have seen in a decade', text: 'There is a scene in the second act — just two brothers, a broken radio, and a silence between them — that I have not been able to stop thinking about. Prakash Gurung does something almost impossible: he makes stillness feel like screaming.', yes: 47, no: 2, bg: 'rgba(139,26,26,.3)', color: '#E8A0A0' },
                    { initials: 'AP', name: 'Amir P.', date: 'April 4, 2082 · Verified Ticket', stars: '★★★★☆', title: 'Hauntingly beautiful, though slow in places', text: "Rajesh Hamal's direction is so restrained it occasionally tips into stasis. But when the play moves, it moves like water: inevitable and impossible to hold.", yes: 31, no: 4, bg: 'rgba(30,60,14,.4)', color: '#9FD870' },
                    { initials: 'RB', name: 'Roshani B.', date: 'March 29, 2082 · Verified Ticket', stars: '★★★★★', title: 'Wept. Could not tell you exactly when it started.', text: 'Pramila Rai has written something that feels less like a play and more like a letter addressed to people who have felt like strangers in their own country. Go. Take someone you love.', yes: 62, no: 1, bg: 'rgba(14,30,60,.4)', color: '#70A8D8' },
                  ].map(r => (
                    <div key={r.name} className="review-card">
                      <div className="reviewer-row">
                        <div className="reviewer-info">
                          <div className="avatar" style={{ background: r.bg, color: r.color }}>{r.initials}</div>
                          <div><div className="reviewer-name">{r.name}</div><div className="reviewer-date">{r.date}</div></div>
                        </div>
                        <div className="review-stars">{r.stars}</div>
                      </div>
                      <div className="review-title">{r.title}</div>
                      <div className="review-text">{r.text}</div>
                      <div className="review-helpful">Helpful? <button className="helpful-btn">Yes ({r.yes})</button><button className="helpful-btn">No ({r.no})</button></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SIDEBAR */}
              <div>
                <div className="book-cta">
                  <div className="book-cta-title">Seto Bagh</div>
                  <div className="book-cta-sub">Showing until April 25, 2082 &nbsp;·&nbsp; From NPR 600</div>
                  <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '.45rem' }}>Book Tickets</button>
                  <div style={{ fontSize: '.6rem', color: 'var(--text-secondary)', textAlign: 'center' }}>No booking fee · Free cancellation up to 24 hrs before</div>
                </div>

                <div className="side-card">
                  <div className="side-title">About This Production</div>
                  {[['Duration', '1 hr 55 min'], ['Language', 'Nepali'], ['Age Rating', '16+'], ['Genre', 'Contemporary Drama'], ['Premiere', 'Falgun 15, 2081'], ['Venue', 'Shilpee Theatre'], ['Running until', 'Apr 25, 2082']].map(([l, v]) => (
                    <div key={l} className="info-row"><span className="info-label">{l}</span><span className="info-val">{v}</span></div>
                  ))}
                </div>

                <div className="side-card">
                  <div className="side-title">Principal Cast</div>
                  {[
                    { initials: 'PG', name: 'Prakash Gurung', role: 'Rajan Karki', bg: 'rgba(139,26,26,.3)', color: '#E8A0A0' },
                    { initials: 'SM', name: 'Sujata Maharjan', role: 'Laxmi, the mother', bg: 'rgba(14,30,60,.4)', color: '#70A8D8' },
                    { initials: 'DK', name: 'Dinesh KC', role: 'Bijay, the brother', bg: 'rgba(30,60,14,.4)', color: '#9FD870' },
                    { initials: 'RP', name: 'Rupa Poudel', role: "Kamala, Bijay's wife", bg: 'rgba(60,40,14,.4)', color: '#D8B870' },
                  ].map(c => (
                    <Link key={c.name} href="/artist" className="cast-item" style={{ textDecoration: 'none' }}>
                      <div className="cast-ava" style={{ background: c.bg, color: c.color }}>{c.initials}</div>
                      <div><div className="cast-name">{c.name}</div><div className="cast-role">{c.role}</div></div>
                    </Link>
                  ))}
                </div>

                <div className="side-card">
                  <div className="side-title">Also Showing</div>
                  {[
                    { title: 'Masan', meta: 'Gurukul · Drama', stars: '★★★★★', grad: 'p1', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=120&q=70&fit=crop' },
                    { title: 'Kagbeni', meta: 'Mandala · Thriller', stars: '★★★★☆', grad: 'p2', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=120&q=70&fit=crop' },
                    { title: 'Kumari', meta: 'NDT · Dance Drama', stars: '★★★★☆', grad: 'p5', img: 'https://images.unsplash.com/photo-1574610758701-f6a8a9d90f8c?w=120&q=70&fit=crop' },
                  ].map(p => (
                    <Link key={p.title} href="/play" className="also-card">
                      <div className={`also-poster ${p.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
                        <img src={p.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .5 }} />
                      </div>
                      <div><div className="also-name">{p.title}</div><div style={{ fontSize: '.62rem', color: 'var(--text-secondary)' }}>{p.meta}</div><div className="stars" style={{ fontSize: '.62rem' }}>{p.stars}</div></div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
