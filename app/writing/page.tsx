import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';

export const metadata: Metadata = { title: 'Writing — Theatre in Nepal' };

const recentCards = [
  { type: 'Review', chipClass: 'chip-review', title: 'Seto Bagh — a haunting meditation on grief and land', byline: 'Pramila Shah · Mar 30', readTime: '8 min', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=500&q=80&fit=crop' },
  { type: 'Profile', chipClass: 'chip-profile', title: 'Dayahang Rai: from stage to screen and back again', byline: 'Rubina Thapa · Apr 1', readTime: '11 min', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80&fit=crop&crop=face' },
  { type: 'Feature', chipClass: 'chip-feature', title: 'Light design in Kathmandu: shadows as storytelling', byline: 'Roshan KC · Apr 2', readTime: '7 min', img: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=500&q=80&fit=crop' },
  { type: 'Interview', chipClass: 'chip-interview', title: 'Pramila Rai on writing Seto Bagh: "The distance is the play"', byline: 'Theatre in Nepal · Apr 4', readTime: '9 min', img: 'https://images.unsplash.com/photo-1574610758701-f6a8a9d90f8c?w=500&q=80&fit=crop' },
  { type: 'Essay', chipClass: 'chip-essay', title: 'Sound and silence: the score of contemporary Nepali drama', byline: 'Kiran Bajracharya · Apr 3', readTime: '12 min', img: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=500&q=80&fit=crop' },
  { type: 'Review', chipClass: 'chip-review', title: 'Masan — five years on, and still the benchmark', byline: 'Samiksha K. · Mar 28', readTime: '6 min', img: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=500&q=80&fit=crop' },
];

const essays = [
  { title: 'The Gurukul Model and the Future of Nepali Theatre', deck: 'How one training philosophy shaped an entire generation of artists — and what happens when the next generation pushes back.', author: 'Ashesh Malla', date: 'Mar 28, 2082', readTime: '14 min', img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=300&q=80&fit=crop' },
  { title: 'Sound and silence: the score of contemporary Nepali drama', deck: 'Kiran Bajracharya on how the soundscape of a production is as composed as any line of dialogue.', author: 'Kiran Bajracharya', date: 'Apr 3, 2082', readTime: '12 min', img: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=300&q=80&fit=crop' },
  { title: 'Physical theatre and the post-earthquake generation', deck: 'A decade after the earthquake, how has physical theatre in Nepal been reshaped by the experience of mass displacement?', author: 'Deepa Lama', date: 'Mar 15, 2082', readTime: '16 min', img: 'https://images.unsplash.com/photo-1574610758701-f6a8a9d90f8c?w=300&q=80&fit=crop' },
];

const reviews = [
  { title: 'Seto Bagh — a haunting meditation on grief and land', deck: "Rajesh Hamal's most disciplined production yet, anchored by a Prakash Gurung performance of extraordinary quietness.", author: 'Pramila Shah', date: 'Mar 30, 2082', rating: '★★★★★', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=300&q=80&fit=crop' },
  { title: 'Masan — five years on, and still the benchmark', deck: 'The revival is leaner, colder, and somehow more devastating than the original. Gurukul at its best.', author: 'Samiksha K.', date: 'Mar 28, 2082', rating: '★★★★★', img: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=300&q=80&fit=crop' },
  { title: 'Kagbeni — a thriller that earns its tension slowly', deck: "Mandala's new production is methodical and confident; it trusts the audience more than most Nepali theatre dares to.", author: 'Amir P.', date: 'Apr 6, 2082', rating: '★★★★☆', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=300&q=80&fit=crop' },
];

export default function WritingPage() {
  return (
    <PageLayout>
      <style>{`
        .writing-featured{background:var(--card-bg);border:var(--border-thin);overflow:hidden;margin-bottom:1.75rem;cursor:pointer;transition:.2s;display:grid;grid-template-columns:1fr 280px;text-decoration:none;color:inherit}
        .writing-featured:hover{border-color:var(--card-hover);text-decoration:none}
        .writing-featured-body{padding:1.5rem}
        .writing-featured-meta{font-size:.6rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:.6rem;display:flex;align-items:center;gap:.5rem}
        .writing-featured-meta::before{content:'◆';font-size:.38rem}
        .writing-featured-title{font-family:'Playfair Display',serif;font-size:1.55rem;line-height:1.25;margin-bottom:.5rem;color:var(--text-primary);transition:.15s}
        .writing-featured:hover .writing-featured-title{color:var(--gold)}
        .writing-featured-deck{font-family:'Cormorant Garamond',serif;font-size:1rem;font-style:italic;color:var(--text-secondary);line-height:1.7;margin-bottom:.85rem}
        .writing-featured-byline{font-size:.7rem;color:var(--text-secondary)}
        .writing-featured-img{position:relative;overflow:hidden;min-height:220px}
        .writing-featured-img img{width:100%;height:100%;object-fit:cover;opacity:.55;transition:transform .4s ease;display:block}
        .writing-featured:hover .writing-featured-img img{transform:scale(1.04)}
        .writing-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem}
        .writing-card{background:var(--card-bg);border:var(--border-thin);overflow:hidden;cursor:pointer;transition:.2s;display:flex;flex-direction:column;text-decoration:none;color:inherit}
        .writing-card:hover{border-color:var(--card-hover);transform:translateY(-2px);text-decoration:none}
        .writing-card-img{width:100%;aspect-ratio:3/2;position:relative;overflow:hidden;background:var(--surface2)}
        .writing-card-img img{width:100%;height:100%;object-fit:cover;opacity:.6;transition:transform .35s ease;display:block}
        .writing-card:hover .writing-card-img img{transform:scale(1.05)}
        .writing-card-body{padding:.85rem .9rem 1rem;flex:1;display:flex;flex-direction:column}
        .writing-type-pill{font-size:.56rem;letter-spacing:.14em;text-transform:uppercase;border:1px solid;padding:.1rem .42rem;display:inline-block;margin-bottom:.5rem;align-self:flex-start}
        .writing-card-title{font-family:'Playfair Display',serif;font-size:.92rem;line-height:1.35;margin-bottom:.35rem;color:var(--text-primary);transition:.15s;flex:1}
        .writing-card:hover .writing-card-title{color:var(--gold)}
        .writing-card-byline{font-size:.65rem;color:var(--text-secondary);margin-top:auto;padding-top:.5rem;border-top:var(--border-thin);display:flex;justify-content:space-between;align-items:center}
        .reading-time{font-size:.6rem;color:var(--text-muted)}
        .writing-list-item{display:flex;gap:1rem;padding:1.1rem 0;border-bottom:var(--border-thin);cursor:pointer;transition:.15s;align-items:flex-start;text-decoration:none;color:inherit}
        .writing-list-item:last-child{border-bottom:none}
        .writing-list-item:hover .writing-list-title{color:var(--gold);text-decoration:none}
        .writing-list-thumb{width:100px;aspect-ratio:3/2;flex-shrink:0;position:relative;overflow:hidden;background:var(--surface2)}
        .writing-list-thumb img{width:100%;height:100%;object-fit:cover;opacity:.6;transition:transform .3s;display:block}
        .writing-list-item:hover .writing-list-thumb img{transform:scale(1.04)}
        .writing-list-type{font-size:.56rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:.3rem}
        .writing-list-title{font-family:'Playfair Display',serif;font-size:1rem;line-height:1.3;margin-bottom:.3rem;color:var(--text-primary);transition:.15s}
        .writing-list-deck{font-family:'Cormorant Garamond',serif;font-size:.88rem;font-style:italic;color:var(--text-secondary);line-height:1.55;margin-bottom:.4rem}
        .writing-list-meta{font-size:.65rem;color:var(--text-secondary);display:flex;gap:.55rem;align-items:center}
        .chip-essay{color:var(--gold);border-color:rgba(201,168,76,.35);background:rgba(201,168,76,.1)}
        .chip-review{color:var(--teal);border-color:rgba(42,173,160,.3);background:rgba(42,173,160,.08)}
        .chip-profile{color:#7EB3F5;border-color:rgba(58,110,200,.3);background:rgba(58,110,200,.1)}
        .chip-interview{color:#CC88EE;border-color:rgba(180,80,180,.3);background:rgba(180,80,180,.1)}
        .chip-feature{color:#F0AA78;border-color:rgba(220,100,50,.3);background:rgba(220,100,50,.1)}
        @media(max-width:900px){.writing-featured{grid-template-columns:1fr}.writing-featured-img{min-height:180px;aspect-ratio:16/7}.writing-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:480px){.writing-grid{grid-template-columns:1fr}.writing-list-thumb{width:72px}}
      `}</style>

      <div className="page-title">Writing</div>
      <div className="page-subtitle">Essays, reviews, profiles, interviews &amp; features on Nepali theatre</div>

      <div className="filter-bar" style={{ marginBottom: '1.35rem' }}>
        <span className="filter-label">Type</span>
        {['All', 'Essays', 'Reviews', 'Profiles', 'Interviews', 'Features'].map((f, i) => (
          <button key={f} className={`filter-btn${i === 0 ? ' active' : ''}`}>{f}</button>
        ))}
      </div>

      {/* Featured */}
      <Link href="/blog" className="writing-featured">
        <div className="writing-featured-body">
          <div className="writing-featured-meta">Essay · Featured</div>
          <div className="writing-featured-title">The Gurukul Model and the Future of Nepali Theatre</div>
          <div className="writing-featured-deck">How one training philosophy shaped an entire generation of artists — and what happens when the next generation pushes back against it.</div>
          <div className="writing-featured-byline">Ashesh Malla &nbsp;·&nbsp; March 28, 2082 &nbsp;·&nbsp; 14 min read</div>
        </div>
        <div className="writing-featured-img">
          <img src="https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&q=80&fit=crop" alt="" />
        </div>
      </Link>

      {/* Recent grid */}
      <div className="sec-title">Recent</div>
      <div className="writing-grid" style={{ marginBottom: '2rem' }}>
        {recentCards.map(c => (
          <Link key={c.title} href="/blog" className="writing-card">
            <div className="writing-card-img"><img src={c.img} alt="" /></div>
            <div className="writing-card-body">
              <span className={`writing-type-pill ${c.chipClass}`}>{c.type}</span>
              <div className="writing-card-title">{c.title}</div>
              <div className="writing-card-byline">
                <span>{c.byline}</span>
                <span className="reading-time">{c.readTime}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Essays list */}
      <div className="sec-title">Essays</div>
      <div style={{ marginBottom: '2rem' }}>
        {essays.map(e => (
          <Link key={e.title} href="/blog" className="writing-list-item">
            <div className="writing-list-thumb"><img src={e.img} alt="" /></div>
            <div>
              <div className="writing-list-type">Essay</div>
              <div className="writing-list-title">{e.title}</div>
              <div className="writing-list-deck">{e.deck}</div>
              <div className="writing-list-meta">
                <span>{e.author}</span><span style={{ opacity: .4 }}>·</span>
                <span>{e.date}</span><span style={{ opacity: .4 }}>·</span>
                <span>{e.readTime}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Reviews list */}
      <div className="sec-title">Reviews</div>
      <div>
        {reviews.map(r => (
          <Link key={r.title} href="/blog" className="writing-list-item">
            <div className="writing-list-thumb"><img src={r.img} alt="" /></div>
            <div>
              <div className="writing-list-type">Review</div>
              <div className="writing-list-title">{r.title}</div>
              <div className="writing-list-deck">{r.deck}</div>
              <div className="writing-list-meta">
                <span>{r.author}</span><span style={{ opacity: .4 }}>·</span>
                <span>{r.date}</span><span style={{ opacity: .4 }}>·</span>
                <span>{r.rating}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
