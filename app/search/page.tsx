'use client';
import { useState, useEffect, KeyboardEvent, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';
import { SearchIcon } from '@/components/icons';

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || 'Seto Bagh';
  const [query, setQuery] = useState(initialQ);
  const [activeTab, setActiveTab] = useState('All');

  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  const playResults = [
    { title: 'Seto Bagh', type: 'Play · Currently Showing', desc: 'A man returns to his ancestral village after twenty years. Contemporary drama about belonging, land, and the cost of leaving. By Pramila Rai.', meta: ['Shilpee Theatre', '★★★★★ 4.8', '214 reviews', 'Showing until Apr 25'], grad: 'p4', img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=420&q=80&fit=crop' },
    { title: 'Aago', type: 'Play · Archive 2080', desc: 'A play about political fire — figurative and literal. Written and performed by Prakash Gurung.', meta: ['Gurukul', '★★★★★ 4.9', '32 performances'], grad: 'p1', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=420&q=80&fit=crop' },
  ];

  const artistResults = [
    { name: 'Prakash Gurung', type: 'Actor · Writer', desc: 'Plays Rajan Karki in Seto Bagh. Also playwright of Aago, Chhaya, Bhansa Ghar. Resident artist, Shilpee Theatre.', meta: ['Shilpee Theatre', '34 acting credits', '11 plays written', '★ 4.9'], img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&fit=crop&crop=face', initials: 'PG', bg: 'rgba(139,26,26,.3)', color: '#E8A0A0' },
    { name: 'Pramila Rai', type: 'Playwright', desc: 'Author of Seto Bagh. Her spare, rhythmically precise style has established her as one of Nepal\'s foremost dramatic voices.', meta: ['Shilpee Theatre', '11 plays', '★ 4.7'], img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80&fit=crop&crop=face', initials: 'PR', bg: 'rgba(14,60,50,.4)', color: '#70D8C0' },
    { name: 'Rajesh Hamal', type: 'Director', desc: 'Directed Seto Bagh. Known for stripped-back, body-centred productions. Associate Artist at Shilpee Theatre.', meta: ['Shilpee Theatre', '32 productions', '★ 4.7'], img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&fit=crop&crop=face', initials: 'RH', bg: 'rgba(30,40,5,.4)', color: '#A8D870' },
    { name: 'Sujata Maharjan', type: 'Actor', desc: 'Plays Laxmi (the mother) in Seto Bagh. Resident company member at Shilpee Theatre.', meta: ['Shilpee Theatre', '28 credits', '★ 4.8'], img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&q=80&fit=crop&crop=face', initials: 'SM', bg: 'rgba(14,30,60,.5)', color: '#70A8D8' },
  ];

  const tabs = [
    { label: 'All', count: 14 },
    { label: 'Plays', count: 3 },
    { label: 'Artists', count: 8 },
    { label: 'Theatre Houses', count: 1 },
    { label: 'Groups', count: 1 },
    { label: 'Writing', count: 1 },
  ];

  function highlight(text: string) {
    if (!initialQ) return text;
    const re = new RegExp(`(${initialQ.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(re);
    return parts.map((p, i) =>
      re.test(p) ? <span key={i} className="highlight">{p}</span> : p
    );
  }

  return (
    <PageLayout>
      <style>{`
        .search-big{position:relative;margin-bottom:.75rem}
        .search-big input{width:100%;background:var(--input-bg);border:var(--border);padding:.7rem 1rem .7rem 2.5rem;font-size:1.05rem;color:var(--text-primary);outline:none;font-family:'Cormorant Garamond',serif;letter-spacing:.02em;transition:.2s;max-width:700px}
        .search-big input:focus{border-color:var(--gold)}
        .search-big-icon{position:absolute;left:.8rem;top:50%;transform:translateY(-50%);display:flex;align-items:center;color:var(--text-muted);opacity:.45;pointer-events:none}
        .search-meta{font-size:.72rem;color:var(--text-secondary);letter-spacing:.06em;margin-bottom:1.5rem}
        .result-tabs{display:flex;gap:0;border-bottom:1px solid rgba(201,168,76,.2);margin-bottom:1.5rem;flex-wrap:wrap}
        .rtab{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;padding:.5rem 1.1rem;cursor:pointer;color:var(--text-secondary);border-bottom:2px solid transparent;margin-bottom:-1px;transition:.15s;font-weight:500;background:none;border-top:none;border-left:none;border-right:none;font-family:'Jost',sans-serif}
        .rtab.active,.rtab:hover{color:var(--gold);border-bottom-color:var(--gold)}
        .result-count{font-size:.62rem;color:var(--text-secondary);background:var(--surface);padding:.08rem .38rem;margin-left:.3rem}
        .result-item{display:flex;gap:1rem;padding:.9rem 0;border-bottom:var(--border-thin);cursor:pointer;transition:.15s;text-decoration:none;color:inherit}
        .result-item:last-child{border-bottom:none}
        .result-item:hover .result-name{color:var(--gold)}
        .result-thumb-sq{flex-shrink:0;border:var(--border-thin);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-style:italic;font-size:.55rem;color:rgba(255,255,255,.85);text-align:center;position:relative;overflow:hidden;width:50px;aspect-ratio:2/3;background-size:cover;background-position:center}
        .result-thumb-circle{width:50px;height:50px;border-radius:50%;flex-shrink:0;border:1px solid rgba(201,168,76,.25);font-size:.72rem;font-weight:500;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;background-size:cover;background-position:center}
        .result-thumb-house{width:50px;height:38px;flex-shrink:0;border:var(--border-thin);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-style:italic;font-size:.65rem;color:rgba(255,255,255,.85)}
        .result-name{font-size:.92rem;font-weight:500;margin-bottom:.18rem;font-family:'Playfair Display',serif;transition:.15s;color:var(--text-primary)}
        .result-type{font-size:.6rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin-bottom:.2rem}
        .result-desc{font-family:'Cormorant Garamond',serif;font-size:.92rem;color:var(--prose-color);line-height:1.55}
        .result-meta{font-size:.65rem;color:var(--text-secondary);margin-top:.25rem;display:flex;gap:.6rem;flex-wrap:wrap}
        .highlight{background:rgba(201,168,76,.2);color:var(--gold);padding:.05rem .15rem}
      `}</style>

      {/* Search bar */}
      <div style={{ marginBottom: 0, paddingBottom: '1.5rem' }}>
        <div className="search-big" style={{ maxWidth: 700 }}>
          <span className="search-big-icon"><SearchIcon size={16} /></span>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Search plays, artists, venues…"
          />
        </div>
        <div className="search-meta">
          Showing results for <strong style={{ color: 'var(--text-primary)' }}>"{initialQ}"</strong> &nbsp;·&nbsp; 14 results across all categories
        </div>
      </div>

      {/* Tabs */}
      <div className="result-tabs">
        {tabs.map(t => (
          <button key={t.label} className={`rtab${activeTab === t.label ? ' active' : ''}`} onClick={() => setActiveTab(t.label)}>
            {t.label} <span className="result-count">{t.count}</span>
          </button>
        ))}
      </div>

      {/* Plays */}
      {(activeTab === 'All' || activeTab === 'Plays') && (
        <>
          <div className="sec-title" style={{ marginBottom: '1rem' }}>Plays</div>
          <div style={{ marginBottom: '1.75rem' }}>
            {playResults.map(p => (
              <Link key={p.title} href="/play" className="result-item">
                <div className={`result-thumb-sq ${p.grad}`} style={{ backgroundImage: `url(${p.img})` }}>
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                    <span style={{ fontSize: '.5rem' }}>{p.title}</span>
                  </div>
                </div>
                <div>
                  <div className="result-type">{p.type}</div>
                  <div className="result-name">{highlight(p.title)}</div>
                  <div className="result-desc">{p.desc}</div>
                  <div className="result-meta">{p.meta.map(m => <span key={m}>{m}</span>)}</div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Artists */}
      {(activeTab === 'All' || activeTab === 'Artists') && (
        <>
          <div className="sec-title" style={{ marginBottom: '1rem' }}>Artists</div>
          <div style={{ marginBottom: '1.75rem' }}>
            {artistResults.map(a => (
              <Link key={a.name} href="/artist" className="result-item">
                <div className="result-thumb-circle" style={{ background: a.bg, color: a.color, backgroundImage: `url(${a.img})` }}>
                  <span style={{ position: 'relative', zIndex: 1 }}>{a.initials}</span>
                </div>
                <div>
                  <div className="result-type">{a.type}</div>
                  <div className="result-name">{a.name}</div>
                  <div className="result-desc">{a.desc}</div>
                  <div className="result-meta">{a.meta.map(m => <span key={m}>{m}</span>)}</div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Theatre Houses */}
      {(activeTab === 'All' || activeTab === 'Theatre Houses') && (
        <>
          <div className="sec-title" style={{ marginBottom: '1rem' }}>Theatre Houses</div>
          <div style={{ marginBottom: '1.75rem' }}>
            <Link href="/theatre-house" className="result-item">
              <div className="result-thumb-house p4">Shilpee</div>
              <div>
                <div className="result-type">Theatre House · Battisputali</div>
                <div className="result-name">Shilpee Theatre</div>
                <div className="result-desc">Currently presenting {highlight('Seto Bagh')} on its main stage. Nepal's oldest continuously active independent theatre venue.</div>
                <div className="result-meta"><span>200 seats</span><span>380+ productions</span><span>Est. 2040 BS</span></div>
              </div>
            </Link>
          </div>
        </>
      )}

      {/* Writing */}
      {(activeTab === 'All' || activeTab === 'Writing') && (
        <>
          <div className="sec-title" style={{ marginBottom: '1rem' }}>Featured Writing</div>
          <div>
            <Link href="/blog" className="result-item">
              <div className="result-thumb-sq p4" style={{ aspectRatio: '1' }}></div>
              <div>
                <div className="result-type">Review · Theatre in Nepal</div>
                <div className="result-name">{highlight('Seto Bagh')} — a haunting meditation on grief and land</div>
                <div className="result-desc">Pramila Shah reviews the opening run at Shilpee Theatre: a call to see it twice, and a sustained argument for Prakash Gurung as Nepal's finest stage actor.</div>
                <div className="result-meta"><span>Pramila Shah</span><span>Mar 30, 2082</span></div>
              </div>
            </Link>
          </div>
        </>
      )}
    </PageLayout>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<PageLayout><div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading…</div></PageLayout>}>
      <SearchContent />
    </Suspense>
  );
}
