import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';
import HomeCarousel from '@/components/HomeCarousel';

export const metadata: Metadata = { title: 'Theatre in Nepal — Home' };

export default function HomePage() {
  return (
    <PageLayout>
      <style>{`
        .home-grid{display:grid;grid-template-columns:1fr 300px;gap:1.5rem;align-items:start}
        .play-card{min-width:calc(25% - .75rem);background:var(--card-bg);border:var(--border-thin);cursor:pointer;transition:.2s;flex-shrink:0;overflow:hidden}
        .play-card:hover{border-color:var(--card-hover);transform:translateY(-2px)}
        .play-card .poster-ph{aspect-ratio:2/3}
        .car-wrap{overflow:hidden}
        .car-controls{display:flex;align-items:center;justify-content:center;gap:.75rem;margin-top:.85rem}
        .car-btn{width:28px;height:28px;border:var(--border-thin);background:transparent;color:var(--gold);cursor:pointer;font-size:.85rem;display:flex;align-items:center;justify-content:center;transition:.15s}
        .car-btn:hover{background:rgba(201,168,76,.1)}
        .dots{display:flex;gap:.35rem}
        .dot{width:4px;height:4px;background:rgba(201,168,76,.3);cursor:pointer;transition:.2s}
        .dot.on{background:var(--gold);width:14px}
        .up-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:.75rem;margin-top:1.25rem}
        .up-card{background:var(--card-bg);border:var(--border-thin);cursor:pointer;transition:.2s;overflow:hidden;position:relative}
        .up-card:hover{border-color:var(--card-hover);transform:translateY(-2px)}
        .up-poster{width:100%;aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
        .up-card .play-info{padding:.42rem .5rem .55rem}
        .up-card .play-name{font-size:.72rem}
        .featured-col{display:flex;flex-direction:column;gap:1rem}
        .widget{background:var(--surface);border:var(--border-thin);padding:1rem}
        .widget-title{font-family:'Playfair Display',serif;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);margin-bottom:.8rem;display:flex;align-items:center;gap:.45rem}
        .widget-title::before{content:'◆';font-size:.38rem}
        .blog-item{display:flex;gap:.6rem;padding:.55rem 0;border-bottom:1px solid rgba(201,168,76,.1);cursor:pointer;transition:.15s}
        .blog-item:last-child{border-bottom:none;padding-bottom:0}
        .blog-item:hover .blog-title{color:var(--gold)}
        .blog-thumb{width:46px;height:46px;flex-shrink:0;border:var(--border-thin);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-style:italic;font-size:.55rem;color:rgba(255,255,255,.85);text-align:center;position:relative;overflow:hidden}
        .blog-title{font-family:'Playfair Display',serif;font-size:.75rem;line-height:1.35;margin-bottom:.18rem;color:var(--text-primary)}
        .blog-meta{font-size:.6rem;color:var(--text-secondary)}
        .vid-item{margin-bottom:.8rem}.vid-item:last-child{margin-bottom:0}
        .vid-frame{width:100%;aspect-ratio:16/9;border:var(--border-thin);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:.2s;position:relative;overflow:hidden}
        .vid-frame:hover{border-color:rgba(201,168,76,.5)}
        .play-btn{width:32px;height:32px;border:2px solid var(--gold);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:.8rem;margin-left:.15rem;transition:.2s;position:relative;z-index:1}
        .vid-frame:hover .play-btn{background:var(--gold);color:var(--bg)}
        .vid-title{font-size:.72rem;margin-top:.32rem;color:var(--text-primary);line-height:1.32}
        .vid-meta{font-size:.6rem;color:var(--text-secondary)}
        @media(max-width:1024px){.home-grid{grid-template-columns:1fr}.featured-col{display:grid;grid-template-columns:1fr 1fr;gap:1rem}.up-grid{grid-template-columns:repeat(4,1fr)}}
        @media(max-width:600px){.play-card{min-width:calc(50% - .5rem)}.up-grid{grid-template-columns:repeat(2,1fr)}.featured-col{grid-template-columns:1fr}}
      `}</style>

      <div className="home-grid">
        {/* LEFT: carousel + up next */}
        <div>
          <section style={{ marginBottom: 0 }}>
            <div className="sec-title">Showing Now</div>
            <HomeCarousel />
          </section>

          <section style={{ marginTop: '1.5rem' }}>
            <div className="sec-title">Up Next</div>
            <div className="up-grid">
              {upNext.map(p => (
                <Link key={p.title} href="/play" className="up-card" style={{ textDecoration: 'none' }}>
                  <div className={`up-poster ${p.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
                    <img src={p.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .45, mixBlendMode: 'luminosity' }} />
                    <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', padding: '.5rem' }}>
                      <div className="poster-art" style={{ fontSize: '.7rem' }}>{p.title}</div>
                    </div>
                  </div>
                  <div className="play-info"><div className="play-name">{p.title}</div></div>
                  <div className="badge-tag">{p.date}</div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT: Featured writing + videos */}
        <aside className="featured-col">
          <div className="widget">
            <div className="widget-title">Featured Writing</div>
            {featuredWriting.map(w => (
              <Link key={w.title} href="/blog" className="blog-item" style={{ textDecoration: 'none' }}>
                <div className={`blog-thumb ${w.grad}`} style={{ position: 'relative', overflow: 'hidden' }}>
                  <img src={w.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .5 }} />
                  <div style={{ position: 'relative', zIndex: 1, fontSize: '.55rem', fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,.85)' }}>{w.type}</div>
                </div>
                <div>
                  <div className="blog-title">{w.title}</div>
                  <div className="blog-meta">{w.meta}</div>
                </div>
              </Link>
            ))}
          </div>

          <div className="widget">
            <div className="widget-title">Watch &amp; Listen</div>
            {featuredVideos.map(v => (
              <div key={v.title} className="vid-item">
                <Link href="/video" className="vid-frame" style={{ textDecoration: 'none' }}>
                  <img src={v.img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: .4 }} />
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                    <div className="play-btn">&#9654;</div>
                  </div>
                </Link>
                <div className="vid-title">{v.title}</div>
                <div className="vid-meta">{v.meta}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </PageLayout>
  );
}

const upNext = [
  { title: 'Machhindranath', date: 'Apr 15', grad: 'p6', img: 'https://images.unsplash.com/photo-1574610758701-f6a8a9d90f8c?w=300&q=80&fit=crop' },
  { title: 'Phool Ko Aankha', date: 'Apr 18', grad: 'p7', img: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=300&q=80&fit=crop' },
  { title: 'Raktabeej', date: 'Apr 22', grad: 'p8', img: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=300&q=80&fit=crop' },
  { title: 'Chiso Hawa', date: 'May 1', grad: 'p1', img: 'https://images.unsplash.com/photo-1559533977-4d1cf0c43b97?w=300&q=80&fit=crop' },
  { title: 'Paral Ko Aago', date: 'May 5', grad: 'p2', img: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=300&q=80&fit=crop' },
  { title: 'Bhumi', date: 'May 9', grad: 'p3', img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=300&q=80&fit=crop' },
  { title: 'Swasni Manchhe', date: 'May 12', grad: 'p9', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=300&q=80&fit=crop' },
  { title: 'Thito', date: 'May 20', grad: 'p10', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=300&q=80&fit=crop' },
];

const featuredWriting = [
  { title: 'The Gurukul model and Nepali theatre\'s future', meta: 'Ashesh Malla · Mar 28', type: 'Essay', grad: 'p1', img: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=200&q=80&fit=crop' },
  { title: 'Seto Bagh — a haunting meditation on grief', meta: 'Pramila Shah · Mar 30', type: 'Review', grad: 'p4', img: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=200&q=80&fit=crop' },
  { title: 'Dayahang Rai: from stage to screen and back', meta: 'Rubina Thapa · Apr 1', type: 'Profile', grad: 'p2', img: 'https://images.unsplash.com/photo-1559533977-4d1cf0c43b97?w=200&q=80&fit=crop' },
  { title: 'Light design in Kathmandu: shadows as storytelling', meta: 'Roshan KC · Apr 2', type: 'Feature', grad: 'p6', img: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=200&q=80&fit=crop' },
];

const featuredVideos = [
  { title: 'Behind the scenes — Masan at Gurukul', meta: 'Documentary · 18 min', img: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=400&q=80&fit=crop' },
  { title: 'Director Sunil Pokhrel on Nepali theatre', meta: 'Interview · 34 min', img: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=400&q=80&fit=crop' },
];
