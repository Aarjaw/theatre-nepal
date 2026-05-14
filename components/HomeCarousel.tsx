'use client';
import Link from 'next/link';
import Carousel from './Carousel';

const showingNow = [
  { title: 'Seto Bagh', sub: 'सेतो बाघ', venue: 'Shilpee · 2082', tag: 'Contemporary', rating: '★★★★★', score: '4.8', grad: 'p4', img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=420&q=80&fit=crop' },
  { title: 'Masan', sub: 'श्मशान', venue: 'Gurukul · 2082', tag: 'Drama', rating: '★★★★★', score: '4.9', grad: 'p1', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=420&q=80&fit=crop' },
  { title: 'Kagbeni', sub: '', venue: 'Mandala · 2082', tag: 'Thriller', rating: '★★★★☆', score: '4.3', grad: 'p2', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=420&q=80&fit=crop' },
  { title: 'Kumari', sub: '', venue: 'NDT · 2082', tag: 'Dance Drama', rating: '★★★★☆', score: '4.5', grad: 'p5', img: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=420&q=80&fit=crop' },
  { title: 'Agan', sub: '', venue: 'Aarohan · 2082', tag: 'Political', rating: '★★★★★', score: '4.7', grad: 'p3', img: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=420&q=80&fit=crop' },
];

export default function HomeCarousel() {
  return (
    <Carousel visibleCount={4}>
      {showingNow.map(p => (
        <Link key={p.title} href="/play" className="play-card" style={{ textDecoration: 'none', minWidth: 'calc(25% - .75rem)', flexShrink: 0, overflow: 'hidden' }}>
          <div className={`poster-ph ${p.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
            <img src={p.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .45, mixBlendMode: 'luminosity' }} />
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', padding: '.8rem' }}>
              <div className="poster-art">
                {p.title}
                {p.sub && <><br /><span style={{ fontSize: '.6rem', opacity: .5 }}>{p.sub}</span></>}
              </div>
              <div className="poster-year">{p.venue}</div>
            </div>
          </div>
          <div className="play-info">
            <div className="play-tag">{p.tag}</div>
            <div className="play-name">{p.title}</div>
            <div><span className="stars">{p.rating}</span><span className="star-ct">{p.score}</span></div>
          </div>
        </Link>
      ))}
    </Carousel>
  );
}
