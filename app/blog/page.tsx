'use client';
import Link from 'next/link';
import { useEffect } from 'react';

export default function BlogPage() {
  useEffect(() => {
    const bar = document.getElementById('readingProgress');
    const tocLinks = document.querySelectorAll<HTMLElement>('.toc-link');
    const headings = document.querySelectorAll<HTMLElement>('.article-body h2, .article-body h3');

    function onScroll() {
      const doc = document.documentElement;
      const pct = doc.scrollHeight > doc.clientHeight
        ? Math.round((doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100)
        : 0;
      if (bar) bar.style.width = pct + '%';

      let current = '';
      headings.forEach(h => { if (window.scrollY >= h.offsetTop - 120) current = h.id; });
      tocLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{`
        .article-hero-wrap{max-width:820px;margin:0 auto;padding:2.5rem 2rem 0}
        .article-category{font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-bottom:.75rem;display:flex;align-items:center;gap:.6rem}
        .article-category::before{content:'◆';font-size:.38rem}
        .article-title{font-family:'Playfair Display',serif;font-size:2.4rem;font-weight:700;line-height:1.15;letter-spacing:.01em;margin-bottom:.75rem}
        .article-subtitle{font-family:'Cormorant Garamond',serif;font-size:1.15rem;font-style:italic;line-height:1.65;color:var(--text-secondary);margin-bottom:1.5rem;max-width:680px}
        .byline{display:flex;align-items:center;gap:.9rem;padding:.9rem 0;border-top:var(--border-thin);border-bottom:var(--border-thin);margin-bottom:1.75rem}
        .byline-ava{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:500;flex-shrink:0;border:1px solid rgba(201,168,76,.25);background:rgba(60,20,5,.4);color:#D8906A}
        .byline-name{font-size:.82rem;font-weight:500}
        .byline-meta{font-size:.65rem;color:var(--text-secondary);margin-top:.08rem}
        .byline-right{margin-left:auto;display:flex;gap:.5rem}
        .share-btn{background:transparent;border:var(--border-thin);color:var(--text-secondary);padding:.28rem .7rem;font-size:.62rem;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;font-family:'Jost',sans-serif;transition:.15s}
        .share-btn:hover{border-color:var(--gold);color:var(--gold)}
        .article-hero-img{width:100%;aspect-ratio:16/7;object-fit:cover;display:block;margin-bottom:1.75rem;border:var(--border-thin)}
        .article-hero-caption{font-size:.65rem;color:var(--text-secondary);margin-top:-.5rem;margin-bottom:1.75rem;font-style:italic;text-align:center;letter-spacing:.04em}
        .article-layout{display:grid;grid-template-columns:1fr 270px;gap:2.5rem;max-width:1100px;margin:0 auto;padding:0 2rem 3rem}
        .article-sidebar{padding-top:2.5rem}
        .article-body{max-width:660px;margin:0 auto}
        .article-body p{font-family:'Cormorant Garamond',serif;font-size:1.13rem;line-height:1.95;color:var(--prose-color);margin-bottom:1.4rem}
        .article-body h2{font-family:'Playfair Display',serif;font-size:1.35rem;font-weight:600;color:var(--text-primary);margin:2.2rem 0 .9rem;padding-top:1rem;border-top:var(--border-thin)}
        .article-body h3{font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:600;color:var(--prose-color);margin:1.6rem 0 .7rem}
        .article-body blockquote{border-left:3px solid var(--gold);padding-left:1.25rem;margin:1.6rem 0;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.2rem;color:var(--text-secondary);line-height:1.75}
        .article-body blockquote cite{display:block;margin-top:.5rem;font-size:.72rem;letter-spacing:.06em;color:var(--text-secondary);font-style:normal}
        .article-body .dropcap::first-letter{font-family:'Playfair Display',serif;font-size:3.8rem;font-weight:700;float:left;line-height:.75;margin:.08em .15em 0 0;color:var(--gold)}
        .pull-quote{border-top:2px solid var(--gold);border-bottom:1px solid rgba(201,168,76,.3);padding:1.2rem 0;margin:2rem 0;font-family:'Playfair Display',serif;font-size:1.3rem;font-style:italic;color:var(--text-primary);line-height:1.5;text-align:center}
        .article-tags{display:flex;gap:.5rem;flex-wrap:wrap;margin:2rem 0 1.5rem;padding-top:1.25rem;border-top:var(--border-thin)}
        .article-tag{font-size:.62rem;letter-spacing:.09em;text-transform:uppercase;background:var(--surface);border:var(--border-thin);padding:.2rem .6rem;color:var(--text-secondary);transition:.15s;cursor:pointer;text-decoration:none;display:inline-block}
        .article-tag:hover{border-color:rgba(201,168,76,.45);color:var(--gold);text-decoration:none}
        .author-bio{background:var(--surface);border:var(--border-thin);padding:1.25rem;display:flex;gap:1rem;align-items:flex-start;margin-bottom:2.5rem}
        .author-bio-ava{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.85rem;font-weight:500;flex-shrink:0;border:1px solid rgba(201,168,76,.25);background:rgba(60,20,5,.4);color:#D8906A}
        .author-bio-name{font-size:.88rem;font-weight:500;margin-bottom:.2rem;font-family:'Playfair Display',serif}
        .author-bio-role{font-size:.65rem;color:var(--gold);letter-spacing:.08em;text-transform:uppercase;margin-bottom:.45rem}
        .author-bio-text{font-family:'Cormorant Garamond',serif;font-size:.97rem;line-height:1.7;color:var(--prose-color)}
        .related-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1rem;margin-bottom:3rem}
        .related-card{background:var(--card-bg);border:var(--border-thin);overflow:hidden;cursor:pointer;transition:.2s;text-decoration:none;display:block;color:inherit}
        .related-card:hover{border-color:rgba(201,168,76,.45);transform:translateY(-2px);text-decoration:none}
        .related-card-img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}
        .related-card-body{padding:.75rem .85rem .9rem}
        .related-card-cat{font-size:.57rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:.3rem}
        .related-card-title{font-family:'Playfair Display',serif;font-size:.88rem;line-height:1.35;color:var(--text-primary);margin-bottom:.3rem;transition:.15s}
        .related-card:hover .related-card-title{color:var(--gold)}
        .related-card-meta{font-size:.62rem;color:var(--text-secondary)}
        .toc{background:var(--surface);border:var(--border-thin);padding:1rem 1.1rem;margin-bottom:1.5rem;position:sticky;top:78px}
        .toc-title{font-size:.65rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:.75rem;display:flex;align-items:center;gap:.5rem}
        .toc-title::before{content:'◆';font-size:.36rem}
        .toc-link{display:block;font-size:.72rem;color:var(--text-secondary);padding:.3rem 0;border-left:2px solid transparent;padding-left:.65rem;transition:.15s;line-height:1.35;text-decoration:none}
        .toc-link:hover,.toc-link.active{color:var(--gold);border-color:var(--gold);text-decoration:none}
        .toc-link.sub{padding-left:1.2rem;font-size:.68rem}
        .reading-progress-bar{height:2px;background:linear-gradient(90deg,var(--gold),rgba(201,168,76,.3));position:sticky;top:58px;z-index:150;width:0%;transition:width .1s}
        @media(max-width:900px){.article-layout{grid-template-columns:1fr}.article-sidebar{padding-top:1rem}.related-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:480px){.article-title{font-size:1.7rem}.related-grid{grid-template-columns:1fr}.article-hero-wrap{padding:1.5rem 1rem 0}.article-layout{padding:0 1rem 2rem}}
      `}</style>

      <div className="reading-progress-bar" id="readingProgress"></div>

      <div className="page-body" id="page-body">
        <div className="content" style={{ padding: '1.5rem 0 0' }}>

          <div className="article-hero-wrap">
            <div className="article-category">Essay</div>
            <h1 className="article-title">The Gurukul Model and the Future of Nepali Theatre</h1>
            <div className="article-subtitle">How one training philosophy shaped an entire generation of artists — and what happens when the next generation pushes back against it.</div>
            <div className="byline">
              <div className="byline-ava">AM</div>
              <div>
                <div className="byline-name">Ashesh Malla</div>
                <div className="byline-meta">March 28, 2082 &nbsp;·&nbsp; 14 min read &nbsp;·&nbsp; <a href="#" style={{ color: 'var(--text-secondary)' }}>Essays</a></div>
              </div>
              <div className="byline-right">
                <button className="share-btn">Share</button>
                <button className="share-btn">Save</button>
              </div>
            </div>
          </div>

          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 2rem' }}>
            <img className="article-hero-img" src="https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=1200&q=80&fit=crop" alt="Theatre rehearsal — performers on a bare stage" />
            <div className="article-hero-caption">Rehearsal at Gurukul Theatre, Thamel. Photograph: Suresh Pun.</div>
          </div>

          <div className="article-layout">
            <article>
              <div className="article-body">
                <p className="dropcap">In the autumn of 2053 BS, Sunil Pokhrel returned to Kathmandu from a residency in Germany and rented a building in Thamel that had previously been used to store carpets. Within six months, it had become Gurukul — the most influential theatre training space Nepal has ever produced, and the blueprint for a model that would reshape the country's performing arts landscape over the following three decades.</p>
                <p>The word <em>gurukul</em> refers to the ancient Indian system of education in which students lived in the home of their teacher, learning through proximity, observation, and sustained immersion rather than formal instruction. Pokhrel's adaptation of this model to contemporary theatre was both deliberate and, in retrospect, inevitable: it produced a cohort of artists who thought, moved, and made work in a recognisably related way.</p>
                <p>The results spoke for themselves. Dayahang Rai, Bipin Karki, Barsha Siwakoti — household names in Nepali cinema now, but theatre artists first, shaped by months and years of daily practice in that converted carpet warehouse. The method was rigorous, demanding, and not always kind. It was also, by almost any measure, extraordinarily effective.</p>

                <h2 id="what-gurukul-taught">What Gurukul Actually Taught</h2>
                <p>The curriculum, if one can call it that, was never written down. It existed in practice: warm-ups that lasted ninety minutes, text work that began not with the lines but with the breath, physical exercises borrowed from Lecoq and Grotowski and adapted — sometimes awkwardly, sometimes brilliantly — to Nepali bodies and Nepali stories.</p>
                <blockquote>
                  "We began every day with silence. Not because Sunil told us to be silent, but because the room demanded it. You walked in and something shifted in your chest."
                  <cite>— Prakash Gurung, in conversation, 2079</cite>
                </blockquote>
                <p>The emphasis was on the ensemble over the individual. Lead roles were earned not through audition but through readiness — a quality that Pokhrel assessed through daily observation rather than any formal process. This was both the model's greatest strength and, as several graduates have noted, its most significant limitation.</p>

                <div className="pull-quote">"The Gurukul model asks everything of its students. The question the next generation is asking is: who gets to decide what everything means?"</div>

                <h2 id="the-inheritance">The Inheritance Problem</h2>
                <p>By 2075 BS, something had shifted. The first generation of Gurukul graduates — those who had trained directly under Pokhrel — were now in their forties, running their own companies, teaching their own students. A second generation had passed through the building. A third was arriving.</p>
                <p>The model had been transmitted. But transmission is never neutral. What the second generation inherited was not quite what the first had learned, and what the third received was something else again — filtered through intermediaries who were themselves still working out what they believed.</p>

                <h3 id="emerging-voices">Emerging Voices</h3>
                <p>The most interesting theatrical work in Kathmandu right now is being made by artists who trained within the Gurukul tradition but are explicitly pushing against it. Nava Theatre Collective, founded in 2079 BS by a group of graduates from multiple institutions, makes verbatim and documentary work that prizes the specific, the particular, and the local.</p>
                <p>This is not, it should be said, a rejection of what Gurukul built. It is something more interesting: a conversation with it. The artists making this work know the tradition they are departing from because they have lived inside it.</p>

                <h2 id="looking-ahead">What Comes Next</h2>
                <p>Nepal's theatrical landscape in 2082 BS is richer, stranger, and more contested than it has ever been. The Gurukul model produced this richness — not only through the artists it trained directly, but through the productive resistance it generated in those who found it insufficient. That is the measure of a genuinely influential tradition: not that everyone follows it, but that everyone has to reckon with it.</p>
                <p>Sunil Pokhrel, now in his late sixties, continues to direct. His most recent production was a chamber piece with four performers, almost no set, and forty-five minutes of uninterrupted silence in the first act. The younger artists who saw it were divided — some moved, some impatient, some both simultaneously. That division, that productive friction, is itself the inheritance.</p>

                <div className="article-tags">
                  {['Gurukul', 'Training', 'Sunil Pokhrel', 'Contemporary Theatre', 'Essay', 'Nepali Theatre'].map(t => (
                    <a key={t} href="#" className="article-tag">{t}</a>
                  ))}
                </div>

                <div className="author-bio">
                  <div className="author-bio-ava">AM</div>
                  <div>
                    <div className="author-bio-name">Ashesh Malla</div>
                    <div className="author-bio-role">Playwright &amp; Director</div>
                    <div className="author-bio-text">Ashesh Malla is the founder of Aarohan Gurukul and one of Nepal's most produced playwrights. He trained under Sunil Pokhrel and has been writing about theatre for thirty years. He lives in Boudha.</div>
                  </div>
                </div>
              </div>

              <div style={{ maxWidth: 660, margin: '0 auto' }}>
                <div className="sec-title" style={{ marginBottom: '1.1rem' }}>More Essays &amp; Reviews</div>
                <div className="related-grid">
                  {[
                    { cat: 'Review', title: 'Seto Bagh — a haunting meditation on grief and land', meta: 'Pramila Shah · Mar 30', img: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=600&q=80&fit=crop' },
                    { cat: 'Profile', title: 'Dayahang Rai: from stage to screen and back again', meta: 'Rubina Thapa · Apr 1', img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=600&q=80&fit=crop' },
                    { cat: 'Feature', title: 'Light design in Kathmandu: shadows as storytelling', meta: 'Roshan KC · Apr 2', img: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=600&q=80&fit=crop' },
                  ].map(r => (
                    <Link key={r.title} href="/blog" className="related-card">
                      <img className="related-card-img" src={r.img} alt={r.title} />
                      <div className="related-card-body">
                        <div className="related-card-cat">{r.cat}</div>
                        <div className="related-card-title">{r.title}</div>
                        <div className="related-card-meta">{r.meta}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </article>

            <aside className="article-sidebar">
              <div className="toc">
                <div className="toc-title">In this essay</div>
                <a href="#what-gurukul-taught" className="toc-link active">What Gurukul Actually Taught</a>
                <a href="#the-inheritance" className="toc-link">The Inheritance Problem</a>
                <a href="#emerging-voices" className="toc-link sub">Emerging Voices</a>
                <a href="#looking-ahead" className="toc-link">What Comes Next</a>
              </div>

              <div className="side-card">
                <div className="side-title">About the Author</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', marginBottom: '.7rem' }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(60,20,5,.4)', color: '#D8906A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.7rem', fontWeight: 500, flexShrink: 0, border: '1px solid rgba(201,168,76,.25)' }}>AM</div>
                  <div><div style={{ fontSize: '.82rem', fontWeight: 500 }}>Ashesh Malla</div><div style={{ fontSize: '.62rem', color: 'var(--gold)' }}>Playwright &amp; Director</div></div>
                </div>
                <Link href="/artist" className="btn-outline" style={{ display: 'block', textAlign: 'center', fontSize: '.62rem', padding: '.35rem', textDecoration: 'none' }}>View Artist Profile</Link>
              </div>

              <div className="side-card">
                <div className="side-title">Related Plays</div>
                {[
                  { title: 'Seto Bagh', meta: 'Shilpee Theatre · Now Showing' },
                  { title: 'Masan', meta: 'Gurukul · Now Showing' },
                  { title: 'Agan', meta: 'Aarohan Gurukul · Now Showing' },
                ].map(p => (
                  <div key={p.title} style={{ padding: '.5rem 0', borderBottom: 'var(--border-thin)' }}>
                    <div style={{ fontSize: '.8rem', fontWeight: 500, marginBottom: '.12rem', fontFamily: "'Playfair Display',serif" }}>
                      <Link href="/play" style={{ color: 'var(--text-primary)' }}>{p.title}</Link>
                    </div>
                    <div style={{ fontSize: '.62rem', color: 'var(--text-secondary)' }}>{p.meta}</div>
                  </div>
                ))}
              </div>

              <div className="side-card">
                <div className="side-title">More from this Writer</div>
                {[
                  { title: 'On directing without a script', meta: 'Essay · Feb 2082' },
                  { title: 'Community theatre after the earthquake', meta: 'Feature · Baishakh 2079' },
                ].map(w => (
                  <div key={w.title} style={{ padding: '.5rem 0', borderBottom: 'var(--border-thin)' }}>
                    <div style={{ fontSize: '.75rem', fontWeight: 500, fontFamily: "'Playfair Display',serif", marginBottom: '.1rem' }}>{w.title}</div>
                    <div style={{ fontSize: '.6rem', color: 'var(--text-secondary)' }}>{w.meta}</div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
