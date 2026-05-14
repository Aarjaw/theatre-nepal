'use client';
import Link from 'next/link';
import { useState } from 'react';

const PlayIcon = ({ size = 20, fill = '#1A1208' }: { size?: number; fill?: string }) => (
  <svg viewBox="0 0 24 24" style={{ width: size, height: size, fill, marginLeft: 3 }}>
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const chapters = [
  { time: '0:00', title: 'Introduction — the play and its context', desc: 'Director Ashesh Malla on why Masan now' },
  { time: '3:14', title: 'The rehearsal room', desc: 'Day one of the final four-week block' },
  { time: '6:48', title: 'Text work — the silence between lines', desc: "How the ensemble approaches Pramila Rai's pauses" },
  { time: '10:22', title: 'Set and light design conversation', desc: 'Anita Shrestha and Bikram Adhikari in dialogue' },
  { time: '14:05', title: 'The final run-through', desc: 'Three days before opening' },
  { time: '17:30', title: 'Opening night — the actors wait', desc: 'Backstage in the last hour before curtain' },
];

const relatedVideos = [
  { title: "Sunil Pokhrel on Nepali Theatre's Identity", meta: 'Interview · 34 min', duration: '34:22', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=70&fit=crop&crop=face' },
  { title: 'Shilpee at 40 — Four Decades', meta: 'Documentary · 24 min', duration: '24:15', img: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=200&q=70&fit=crop' },
  { title: 'Kagbeni — Act II Excerpt', meta: 'Performance · 12 min', duration: '12:04', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=200&q=70&fit=crop' },
  { title: 'Physical Theatre and the Post-Earthquake Generation', meta: 'Documentary · 31 min', duration: '31:08', img: 'https://images.unsplash.com/photo-1574610758701-f6a8a9d90f8c?w=200&q=70&fit=crop' },
  { title: 'Prakash Gurung — Writing and Acting as One Practice', meta: 'Interview · 23 min', duration: '22:55', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=70&fit=crop&crop=face' },
];

export default function VideoPage() {
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <style>{`
        .video-player-wrap{background:#0a0700;border-bottom:var(--border-thin)}
        .video-player{position:relative;max-width:1100px;margin:0 auto;aspect-ratio:16/9;overflow:hidden;cursor:pointer;background:#000}
        .video-player img{width:100%;height:100%;object-fit:cover;display:block;transition:opacity .3s}
        .video-big-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transition:opacity .2s}
        .video-big-play-btn{width:80px;height:80px;border-radius:50%;border:3px solid var(--gold);display:flex;align-items:center;justify-content:center;transition:.2s;background:rgba(10,7,3,.5)}
        .video-player:hover .video-big-play-btn{background:rgba(201,168,76,.2);transform:scale(1.06)}
        .now-playing-badge{position:absolute;top:1rem;left:1rem;font-size:.65rem;letter-spacing:.1em;text-transform:uppercase;background:var(--crimson);color:var(--text-primary);padding:.18rem .55rem;display:flex;align-items:center;gap:.4rem}
        .video-category-pg{font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-bottom:.5rem;display:flex;align-items:center;gap:.5rem}
        .video-category-pg::before{content:'◆';font-size:.38rem}
        .video-title-lg{font-family:'Playfair Display',serif;font-size:1.75rem;font-weight:700;line-height:1.15;margin-bottom:.5rem;color:var(--text-primary)}
        .video-byline{font-size:.72rem;color:var(--text-secondary);display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}
        .video-byline-dot{width:3px;height:3px;border-radius:50%;background:var(--text-secondary);flex-shrink:0}
        .video-actions{display:flex;gap:.65rem;flex-wrap:wrap}
        .video-body{padding:1.5rem;max-width:1300px;margin:0 auto}
        .video-layout{display:grid;grid-template-columns:1fr 300px;gap:1.5rem;align-items:start}
        .chapter-item{display:flex;gap:.85rem;padding:.6rem 0;border-bottom:1px solid rgba(201,168,76,.09);cursor:pointer;transition:.15s;align-items:flex-start}
        .chapter-item:last-child{border-bottom:none}
        .chapter-item:hover .chapter-title{color:var(--gold)}
        .chapter-time{font-family:'Playfair Display',serif;font-size:.78rem;color:var(--gold);min-width:42px;padding-top:.08rem;flex-shrink:0}
        .chapter-title{font-size:.84rem;font-weight:500;margin-bottom:.1rem;transition:.15s;color:var(--text-primary)}
        .chapter-desc{font-size:.65rem;color:var(--text-secondary)}
        .related-video{display:flex;gap:.7rem;padding:.6rem 0;border-bottom:var(--border-thin);cursor:pointer;text-decoration:none;color:inherit;transition:.15s}
        .related-video:last-child{border-bottom:none}
        .related-video:hover .related-title{color:var(--gold)}
        .related-thumb{width:90px;aspect-ratio:16/9;flex-shrink:0;position:relative;overflow:hidden;background:#0a0700}
        .related-thumb img{width:100%;height:100%;object-fit:cover;opacity:.75;display:block;transition:transform .3s}
        .related-video:hover .related-thumb img{transform:scale(1.04)}
        .related-thumb-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
        .related-thumb-play-btn{width:28px;height:28px;border-radius:50%;background:rgba(201,168,76,.8);display:flex;align-items:center;justify-content:center}
        .related-dur{position:absolute;bottom:.25rem;right:.28rem;font-size:.52rem;background:rgba(10,7,3,.85);color:var(--text-primary);padding:.05rem .28rem}
        .related-title{font-size:.76rem;font-weight:500;margin-bottom:.12rem;transition:.15s;line-height:1.3;color:var(--text-primary)}
        .related-meta{font-size:.62rem;color:var(--text-secondary)}
        @media(max-width:900px){.video-layout{grid-template-columns:1fr}.video-title-lg{font-size:1.35rem}}
        @media(max-width:480px){.video-body{padding:1rem}.video-big-play-btn{width:60px;height:60px}}
      `}</style>

      <div className="page-body" id="page-body">
        <div className="content" style={{ padding: 0 }}>

          {/* PLAYER */}
          <div className="video-player-wrap">
            <div className="video-player" onClick={() => setPlaying(true)}>
              <img
                src="https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=1200&q=80&fit=crop"
                alt="Masan documentary thumbnail"
                style={{ opacity: playing ? 0.25 : 1 }}
              />
              {!playing && (
                <div className="video-big-play">
                  <div className="video-big-play-btn">
                    <PlayIcon size={28} fill="var(--gold)" />
                  </div>
                </div>
              )}
              {playing && (
                <div className="now-playing-badge">
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--crimson)', display: 'inline-block', animation: 'pulse 1s ease-in-out infinite' }}></span>
                  Now Playing
                </div>
              )}
            </div>
          </div>

          {/* META STRIP */}
          <div style={{ background: 'var(--surface)', borderBottom: 'var(--border-thin)' }}>
            <div style={{ padding: '1rem 1.5rem', maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <div>
                <div className="video-category-pg">Documentary</div>
                <h1 className="video-title-lg">Behind the Scenes — Masan at Gurukul</h1>
                <div className="video-byline">
                  <span>Theatre in Nepal</span><div className="video-byline-dot"></div>
                  <span>March 2082</span><div className="video-byline-dot"></div>
                  <span>18 min 42 sec</span><div className="video-byline-dot"></div>
                  <span>1.2k views</span>
                </div>
              </div>
              <div className="video-actions">
                <button className="btn-gold">Share</button>
                <button className="btn-outline">+ Watchlist</button>
              </div>
            </div>
          </div>

          {/* BODY */}
          <div className="video-body">
            <div className="video-layout">
              <div>
                <div className="content-block">
                  <div className="sec-head">About This Video</div>
                  <div className="prose">
                    <p>A rare, intimate look inside Gurukul Theatre's rehearsal process for <em>Masan</em> — the production that earned the company their most sustained critical recognition in a decade. Filmed over the final four weeks of rehearsal, this documentary follows director Ashesh Malla and his ensemble as they strip the play down to its emotional core.</p>
                    <p>The camera is present for moments rarely seen: the conversations between scenes that shape character, the physical work that underpins the stillness audiences witness on stage, and the arguments — gentle and sometimes not — about what a scene is really for.</p>
                  </div>
                </div>

                <div className="content-block">
                  <div className="sec-head">Chapters</div>
                  {chapters.map(c => (
                    <div key={c.time} className="chapter-item">
                      <div className="chapter-time">{c.time}</div>
                      <div>
                        <div className="chapter-title">{c.title}</div>
                        <div className="chapter-desc">{c.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="content-block">
                  <div className="sec-head">Related Play</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '.5rem 0' }}>
                    <div className="p1" style={{ width: 54, aspectRatio: '2/3', flexShrink: 0, border: 'var(--border-thin)', position: 'relative', overflow: 'hidden' }}>
                      <img src="https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=120&q=70&fit=crop" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .5 }} />
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '.92rem', marginBottom: '.12rem' }}>
                        <Link href="/play" style={{ color: 'var(--text-primary)' }}>Masan</Link>
                      </div>
                      <div style={{ fontSize: '.68rem', color: 'var(--text-secondary)' }}>Gurukul · Currently Showing</div>
                      <div className="stars" style={{ fontSize: '.72rem', marginTop: '.2rem' }}>★★★★★</div>
                    </div>
                    <button className="btn-primary" style={{ marginLeft: 'auto' }}>Book Tickets</button>
                  </div>
                </div>
              </div>

              {/* SIDEBAR */}
              <div>
                <div className="side-card">
                  <div className="side-title">Up Next</div>
                  {relatedVideos.map(v => (
                    <Link key={v.title} href="/video" className="related-video">
                      <div className="related-thumb">
                        <img src={v.img} alt="" />
                        <div className="related-thumb-play">
                          <div className="related-thumb-play-btn">
                            <PlayIcon size={10} />
                          </div>
                        </div>
                        <div className="related-dur">{v.duration}</div>
                      </div>
                      <div>
                        <div className="related-title">{v.title}</div>
                        <div className="related-meta">{v.meta}</div>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="side-card">
                  <div className="side-title">About Gurukul</div>
                  {[['Founded', '2053 BS'], ['Type', 'Black Box'], ['Location', 'Thamel, KTM']].map(([l, v]) => (
                    <div key={l} className="info-row"><span className="info-label">{l}</span><span className="info-val">{v}</span></div>
                  ))}
                  <div style={{ marginTop: '.75rem' }}>
                    <Link href="/theatre-house" className="btn-outline" style={{ display: 'block', textAlign: 'center', fontSize: '.65rem', textDecoration: 'none' }}>View Theatre House →</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
