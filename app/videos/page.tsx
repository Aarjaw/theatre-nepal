import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';

export const metadata: Metadata = { title: 'Videos — Theatre in Nepal' };

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" style={{ width: 18, height: 18, fill: '#1A1208' }}>
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const PlayIconLg = () => (
  <svg viewBox="0 0 24 24" style={{ width: 20, height: 20, fill: 'var(--gold)', transition: '.2s', marginLeft: 3 }}>
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const docs = [
  { title: 'Behind the Scenes — Masan at Gurukul', meta: 'Gurukul · Mar 2082 · 18 min', duration: '18:42', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=600&q=80&fit=crop' },
  { title: 'Shilpee at 40 — Four Decades of Nepali Theatre', meta: 'Shilpee Theatre · Jan 2082 · 24 min', duration: '24:15', img: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=600&q=80&fit=crop' },
  { title: 'Physical Theatre and the Post-Earthquake Generation', meta: 'Aarohan Gurukul · Dec 2081 · 31 min', duration: '31:08', img: 'https://images.unsplash.com/photo-1574610758701-f6a8a9d90f8c?w=600&q=80&fit=crop' },
];

const interviews = [
  { title: "Sunil Pokhrel on Nepali Theatre's Identity", meta: 'Theatre in Nepal · Feb 2082 · 34 min', duration: '34:22', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&fit=crop&crop=face' },
  { title: 'Prakash Gurung — Writing and Acting as One Practice', meta: 'Theatre in Nepal · Mar 2082 · 23 min', duration: '22:55', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80&fit=crop&crop=face' },
  { title: 'Pramila Rai on Writing Seto Bagh', meta: 'Theatre in Nepal · Apr 2082 · 18 min', duration: '18:30', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80&fit=crop&crop=face' },
];

const excerpts = [
  { title: 'Kagbeni — Act II Excerpt', meta: 'Mandala Theatre · Apr 2082 · 12 min', duration: '12:04', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=600&q=80&fit=crop' },
  { title: 'Kumari — Opening Sequence', meta: 'National Dance Theatre · Mar 2082 · 8 min', duration: '08:17', img: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&q=80&fit=crop' },
  { title: 'Agan — Final Act', meta: 'Aarohan Gurukul · Feb 2082 · 15 min', duration: '15:33', img: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=600&q=80&fit=crop' },
];

function VideoCard({ title, meta, duration, img, cat }: { title: string; meta: string; duration: string; img: string; cat: string }) {
  return (
    <Link href="/video" style={{ background: 'var(--card-bg)', border: 'var(--border-thin)', cursor: 'pointer', overflow: 'hidden', textDecoration: 'none', display: 'block', color: 'inherit', transition: '.2s' }}
      className="video-card">
      <div className="video-thumb" style={{ width: '100%', aspectRatio: '16/9', position: 'relative', overflow: 'hidden', background: '#0a0700' }}>
        <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .75, display: 'block', transition: 'transform .35s ease' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="video-play-btn" style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(201,168,76,.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '.2s', flexShrink: 0 }}>
            <PlayIcon />
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: '.5rem', right: '.55rem', fontSize: '.62rem', background: 'rgba(10,7,3,.85)', color: 'var(--text-primary)', padding: '.1rem .38rem', letterSpacing: '.04em' }}>{duration}</div>
        <div style={{ position: 'absolute', top: '.5rem', left: '.5rem', fontSize: '.55rem', letterSpacing: '.1em', textTransform: 'uppercase', background: 'rgba(201,168,76,.2)', color: 'var(--gold)', border: '1px solid rgba(201,168,76,.4)', padding: '.1rem .38rem' }}>{cat}</div>
      </div>
      <div style={{ padding: '.75rem .85rem .9rem' }}>
        <div className="video-title" style={{ fontFamily: "'Playfair Display',serif", fontSize: '.9rem', lineHeight: 1.35, marginBottom: '.3rem', color: 'var(--text-primary)', transition: '.15s' }}>{title}</div>
        <div style={{ fontSize: '.63rem', color: 'var(--text-secondary)' }}>{meta}</div>
      </div>
    </Link>
  );
}

export default function VideosPage() {
  return (
    <PageLayout>
      <style>{`
        .video-card:hover{border-color:var(--card-hover)!important;transform:translateY(-2px)}
        .video-card:hover .video-title{color:var(--gold)!important}
        .video-card:hover .video-play-btn{background:var(--gold)!important;transform:scale(1.08)}
        .video-card:hover img{transform:scale(1.04);opacity:.9!important}
        .video-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem}
        .video-featured:hover img{transform:scale(1.02)}
        @media(max-width:900px){.video-grid{grid-template-columns:repeat(2,1fr)}.video-featured-thumb{aspect-ratio:16/9!important}}
        @media(max-width:480px){.video-grid{grid-template-columns:1fr}}
      `}</style>

      <div className="page-title">Videos</div>
      <div className="page-subtitle">Documentaries, interviews, performance excerpts &amp; behind the scenes</div>

      <div className="filter-bar" style={{ marginBottom: '1.35rem' }}>
        <span className="filter-label">Category</span>
        {['All', 'Documentary', 'Interview', 'Performance', 'Behind the Scenes', 'Workshop'].map((f, i) => (
          <button key={f} className={`filter-btn${i === 0 ? ' active' : ''}`}>{f}</button>
        ))}
      </div>

      {/* Featured */}
      <Link href="/video" className="video-featured" style={{ background: 'var(--card-bg)', border: 'var(--border-thin)', overflow: 'hidden', marginBottom: '1.75rem', cursor: 'pointer', display: 'block', textDecoration: 'none', transition: '.2s' }}>
        <div className="video-featured-thumb" style={{ width: '100%', aspectRatio: '16/6', position: 'relative', overflow: 'hidden', background: '#0a0700' }}>
          <img src="https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=1200&q=80&fit=crop" alt="Masan documentary" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .65, display: 'block', transition: 'transform .4s ease' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg,rgba(10,7,3,.9) 0%,rgba(10,7,3,.3) 60%,transparent 100%)', display: 'flex', alignItems: 'flex-end', padding: '1.5rem' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', border: '2px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '1.1rem', flexShrink: 0 }}>
              <PlayIconLg />
            </div>
            <div>
              <div style={{ fontSize: '.58rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--gold)', border: '1px solid rgba(201,168,76,.4)', padding: '.12rem .45rem', marginBottom: '.5rem', display: 'inline-block' }}>Documentary · Featured</div>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '.3rem', lineHeight: 1.2 }}>Behind the Scenes — Masan at Gurukul</h2>
              <p style={{ fontSize: '.75rem', color: 'var(--text-secondary)', fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic' }}>A rare look inside Gurukul's rehearsal process for their most acclaimed production in a decade · 18 min</p>
            </div>
          </div>
        </div>
      </Link>

      <div className="sec-title">Documentaries</div>
      <div className="video-grid" style={{ marginBottom: '2rem' }}>
        {docs.map(v => <VideoCard key={v.title} {...v} cat="Documentary" />)}
      </div>

      <div className="sec-title">Interviews</div>
      <div className="video-grid" style={{ marginBottom: '2rem' }}>
        {interviews.map(v => <VideoCard key={v.title} {...v} cat="Interview" />)}
      </div>

      <div className="sec-title">Performance Excerpts</div>
      <div className="video-grid">
        {excerpts.map(v => <VideoCard key={v.title} {...v} cat="Performance" />)}
      </div>
    </PageLayout>
  );
}
