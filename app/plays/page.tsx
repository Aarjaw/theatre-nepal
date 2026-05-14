'use client';
import { useState } from 'react';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';

const showing = [
  { title: 'Seto Bagh', tag: 'Contemporary Drama', rating: '★★★★★', score: '4.8', grad: 'p4', img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=420&q=80&fit=crop', desc: 'A man returns to his ancestral village after two decades, unravelling the myth of progress, identity and belonging.', meta: 'Contemporary Drama · Shilpee Theatre · 1 hr 55 min · 16+', reviews: '214 reviews' },
  { title: 'Masan', tag: 'Drama · Nepali', rating: '★★★★★', score: '4.9', grad: 'p1', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=420&q=80&fit=crop', desc: 'A grieving family navigates loss, land and the rituals of departure in a Nepali mountain town.', meta: 'Drama · Gurukul · 2 hr 10 min · 14+', reviews: '128 reviews' },
  { title: 'Kagbeni', tag: 'Thriller', rating: '★★★★☆', score: '4.3', grad: 'p2', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=420&q=80&fit=crop', desc: 'A stranger arrives in a remote village. Nothing is as it seems.', meta: 'Thriller · Mandala Theatre · 1 hr 45 min · 16+', reviews: '89 reviews' },
  { title: 'Kumari', tag: 'Dance Drama', rating: '★★★★☆', score: '4.5', grad: 'p5', img: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=420&q=80&fit=crop', desc: 'The living goddess — myth, girlhood and ceremony in contemporary Kathmandu.', meta: 'Dance Drama · NDT · 1 hr 30 min · All ages', reviews: '62 reviews' },
];

const upcoming = [
  { title: 'Machhindranath', tag: 'Mythological', rating: '★★★★☆', score: 'Presale', grad: 'p6', img: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=420&q=80&fit=crop', date: 'Apr 15' },
  { title: 'Phool Ko Aankha', tag: 'Contemporary', rating: '★★★★★', score: 'Presale', grad: 'p7', img: 'https://images.unsplash.com/photo-1574610758701-f6a8a9d90f8c?w=420&q=80&fit=crop', date: 'Apr 18' },
  { title: 'Raktabeej', tag: 'Political Drama', rating: '★★★★☆', score: 'Presale', grad: 'p8', img: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=420&q=80&fit=crop', date: 'Apr 22' },
  { title: 'Bhumi', tag: 'Drama', rating: '★★★★★', score: 'Presale', grad: 'p9', img: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=420&q=80&fit=crop', date: 'May 9' },
];

export default function PlaysPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [statusFilter, setStatusFilter] = useState('all');
  const [genreFilter, setGenreFilter] = useState('All');

  return (
    <PageLayout>
      <style>{`
        .plays-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.1rem}
        .play-card-full{background:var(--card-bg);border:var(--border-thin);cursor:pointer;transition:.2s;overflow:hidden;position:relative}
        .play-card-full:hover{border-color:rgba(201,168,76,.5);transform:translateY(-3px)}
        .play-card-full .poster-ph{aspect-ratio:2/3}
        .play-card-full .play-info{padding:.7rem .85rem .9rem}
        .play-card-full .play-name{font-size:.88rem}
        .now-badge{background:var(--crimson);color:var(--text-primary);font-size:.55rem;padding:.12rem .38rem;letter-spacing:.07em;text-transform:uppercase;position:absolute;top:.4rem;left:.4rem}
        .soon-badge{background:rgba(201,168,76,.2);color:var(--gold);border:1px solid rgba(201,168,76,.4);font-size:.55rem;padding:.12rem .38rem;letter-spacing:.07em;text-transform:uppercase;position:absolute;top:.4rem;left:.4rem}
        .list-view-c{display:flex;flex-direction:column;gap:.85rem}
        .play-list-item{background:var(--card-bg);border:var(--border-thin);padding:1rem 1.1rem;display:flex;gap:1.1rem;align-items:center;cursor:pointer;transition:.2s}
        .play-list-item:hover{border-color:rgba(201,168,76,.5)}
        .list-poster{width:52px;aspect-ratio:2/3;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-style:italic;font-size:.55rem;color:rgba(255,255,255,.85);text-align:center;border:var(--border-thin)}
        .list-info{flex:1}
        .list-title{font-family:'Playfair Display',serif;font-size:.95rem;margin-bottom:.18rem}
        .list-meta{font-size:.68rem;color:var(--text-secondary);margin-bottom:.25rem}
        .list-desc{font-family:'Cormorant Garamond',serif;font-size:.92rem;color:var(--prose-color);line-height:1.55}
        .list-right{text-align:right;flex-shrink:0}
        .view-toggle{display:flex;gap:.4rem}
        .vtoggle-btn{width:28px;height:28px;background:transparent;border:var(--border-thin);color:var(--text-secondary);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:.8rem;transition:.15s}
        .vtoggle-btn.active,.vtoggle-btn:hover{border-color:var(--gold);color:var(--gold)}
        @media(max-width:768px){.plays-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:480px){.plays-grid{grid-template-columns:1fr}}
      `}</style>

      <div className="page-title">Plays</div>
      <div className="page-subtitle">All productions — past, present &amp; forthcoming</div>

      {/* Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
          <div className="filter-bar" style={{ marginBottom: '.3rem' }}>
            <span className="filter-label">Status</span>
            {['all', 'showing', 'upcoming', 'archive'].map(f => (
              <button key={f} className={`filter-btn${statusFilter === f ? ' active' : ''}`} onClick={() => setStatusFilter(f)}>
                {f === 'all' ? 'All' : f === 'showing' ? 'Showing Now' : f === 'upcoming' ? 'Up Next' : 'Archive'}
              </button>
            ))}
          </div>
          <div className="filter-bar" style={{ marginBottom: 0 }}>
            <span className="filter-label">Genre</span>
            {['All', 'Drama', 'Dance Drama', 'Political', 'Thriller', 'Contemporary', 'Classical'].map(g => (
              <button key={g} className={`filter-btn${genreFilter === g ? ' active' : ''}`} onClick={() => setGenreFilter(g)}>{g}</button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
          <div className="view-toggle">
            <button className={`vtoggle-btn${view === 'grid' ? ' active' : ''}`} onClick={() => setView('grid')} title="Grid view">⊞</button>
            <button className={`vtoggle-btn${view === 'list' ? ' active' : ''}`} onClick={() => setView('list')} title="List view">☰</button>
          </div>
          <select style={{ background: 'var(--surface2)', border: 'var(--border-thin)', color: 'var(--text-primary)', padding: '.32rem .65rem', fontSize: '.72rem', fontFamily: "'Jost',sans-serif", outline: 'none', cursor: 'pointer' }}>
            <option>Sort: Newest First</option>
            <option>Sort: Rating ↓</option>
            <option>Sort: A–Z</option>
            <option>Sort: Show Date</option>
          </select>
        </div>
      </div>

      {/* Currently Showing */}
      {(statusFilter === 'all' || statusFilter === 'showing') && (
        <>
          <div className="sec-title" style={{ marginBottom: '1rem' }}>Currently Showing</div>
          {view === 'grid' ? (
            <div className="plays-grid" style={{ marginBottom: '2rem' }}>
              {showing.map(p => (
                <Link key={p.title} href="/play" className="play-card-full" style={{ textDecoration: 'none' }}>
                  <div className={`poster-ph ${p.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
                    <img src={p.img} alt={p.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45, mixBlendMode: 'luminosity' }} />
                    <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', padding: '.8rem' }}>
                      <div className="poster-art">{p.title}</div>
                    </div>
                  </div>
                  <div className="now-badge">Now</div>
                  <div className="play-info">
                    <div className="play-tag">{p.tag}</div>
                    <div className="play-name">{p.title}</div>
                    <div><span className="stars">{p.rating}</span><span className="star-ct">{p.score}</span></div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="list-view-c" style={{ marginBottom: '2rem' }}>
              {showing.map(p => (
                <Link key={p.title} href="/play" className="play-list-item" style={{ textDecoration: 'none' }}>
                  <div className={`list-poster ${p.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
                    <img src={p.img} alt={p.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
                    <div style={{ position: 'relative', zIndex: 1, fontFamily: "'Playfair Display',serif", fontStyle: 'italic', fontSize: '.5rem', color: 'rgba(255,255,255,.85)', textAlign: 'center', padding: '.2rem' }}>{p.title}</div>
                  </div>
                  <div className="list-info">
                    <div className="list-title">{p.title}</div>
                    <div className="list-meta">{p.meta}</div>
                    <div className="list-desc">{p.desc}</div>
                  </div>
                  <div className="list-right">
                    <div className="stars" style={{ fontSize: '.85rem' }}>{p.rating}</div>
                    <div style={{ fontSize: '.65rem', color: 'var(--text-secondary)', marginTop: '.2rem' }}>{p.score} · {p.reviews}</div>
                    <div style={{ marginTop: '.5rem' }}><span className="now-badge" style={{ position: 'static' }}>Now Showing</span></div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}

      {/* Upcoming */}
      {(statusFilter === 'all' || statusFilter === 'upcoming') && (
        <>
          <div className="sec-title" style={{ marginBottom: '1rem' }}>Up Next</div>
          <div className="plays-grid" style={{ marginBottom: '2rem' }}>
            {upcoming.map(p => (
              <Link key={p.title} href="/play" className="play-card-full" style={{ textDecoration: 'none' }}>
                <div className={`poster-ph ${p.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
                  <img src={p.img} alt={p.title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45, mixBlendMode: 'luminosity' }} />
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', padding: '.8rem' }}>
                    <div className="poster-art">{p.title}</div>
                  </div>
                </div>
                <div className="soon-badge">{p.date}</div>
                <div className="play-info">
                  <div className="play-tag">{p.tag}</div>
                  <div className="play-name">{p.title}</div>
                  <div><span className="stars">{p.rating}</span><span className="star-ct">{p.score}</span></div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </PageLayout>
  );
}
