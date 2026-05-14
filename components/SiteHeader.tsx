'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { useTheme } from './ThemeProvider';
import {
  MenuIcon, SearchIcon, GlobeIcon, ChevronDownIcon,
  BellIcon, UserIcon, SunIcon, MoonIcon,
} from './icons';
import Sidebar from './Sidebar';

export default function SiteHeader() {
  const { theme, toggle } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('tn-lang') || 'en';
    setLang(saved.toUpperCase());
  }, []);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (!headerRef.current?.contains(e.target as Node)) {
        setLangOpen(false); setNotifOpen(false); setProfileOpen(false);
      }
    }
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  function handleSearch(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  function setLanguage(code: string) {
    setLang(code.toUpperCase());
    localStorage.setItem('tn-lang', code);
    setLangOpen(false);
  }

  const toggle1 = (name: 'lang' | 'notif' | 'profile') => {
    setLangOpen(name === 'lang' ? !langOpen : false);
    setNotifOpen(name === 'notif' ? !notifOpen : false);
    setProfileOpen(name === 'profile' ? !profileOpen : false);
  };

  return (
    <>
      <header ref={headerRef}>
        <div className="header-left">
          <button className="sidebar-toggle-btn" onClick={() => setSidebarOpen(v => !v)} aria-label="Toggle menu">
            <MenuIcon />
          </button>
          <div className="logo">
            <Link href="/">Theatre in <span>Nepal</span></Link>
          </div>
        </div>

        <div className="hsearch">
          <span className="hsearch-icon"><SearchIcon /></span>
          <input
            type="text"
            placeholder="Search plays, artists, venues…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleSearch}
            autoComplete="off"
          />
        </div>

        <div className="header-controls">
          {/* Language */}
          <div className={`hctrl-wrap${langOpen ? ' open' : ''}`}>
            <button className="lang-pill" onClick={() => toggle1('lang')} aria-label="Language">
              <GlobeIcon /><span>{lang}</span><ChevronDownIcon />
            </button>
            <div className="hctrl-dropdown">
              <div className="hctrl-hd">Language / भाषा</div>
              <a href="#" className={`hctrl-item${lang === 'EN' ? ' lang-active' : ''}`} onClick={e => { e.preventDefault(); setLanguage('en'); }}>🇬🇧&nbsp; English</a>
              <a href="#" className={`hctrl-item${lang === 'NE' ? ' lang-active' : ''}`} onClick={e => { e.preventDefault(); setLanguage('ne'); }}>🇳🇵&nbsp; नेपाली</a>
            </div>
          </div>

          {/* Notifications */}
          <div className={`hctrl-wrap${notifOpen ? ' open' : ''}`}>
            <button className="hbtn hbtn-notif" onClick={() => toggle1('notif')} aria-label="Notifications"><BellIcon /></button>
            <div className="hctrl-dropdown hctrl-wide">
              <div className="hctrl-hd">Notifications <span className="hctrl-badge">3 new</span></div>
              <a href="#" className="hctrl-item hctrl-notif hctrl-unread">
                <span className="ndot"></span>
                <span><strong className="ntitle">Seto Bagh — run extended</strong><span className="nmeta">New dates added through Apr 25 · 2h ago</span></span>
              </a>
              <a href="#" className="hctrl-item hctrl-notif hctrl-unread">
                <span className="ndot"></span>
                <span><strong className="ntitle">New review on Masan</strong><span className="nmeta">Roshani B. left a 5-star review · 5h ago</span></span>
              </a>
              <a href="#" className="hctrl-item hctrl-notif hctrl-unread">
                <span className="ndot"></span>
                <span><strong className="ntitle">Machhindranath opens Apr 15</strong><span className="nmeta">On your watchlist · 1d ago</span></span>
              </a>
              <a href="#" className="hctrl-item hctrl-notif">
                <span className="ndot ndot-read"></span>
                <span><strong className="ntitle">Kagbeni — last week of run</strong><span className="nmeta">Ends Apr 18 · 3d ago</span></span>
              </a>
              <div className="hctrl-ft"><a href="#">View all</a> · <a href="#">Mark all read</a></div>
            </div>
          </div>

          {/* Profile */}
          <div className={`hctrl-wrap${profileOpen ? ' open' : ''}`}>
            <button className="hbtn" onClick={() => toggle1('profile')} aria-label="Profile"><UserIcon /></button>
            <div className="hctrl-dropdown hctrl-right">
              <div className="prof-hero">
                <div className="prof-ava">TG</div>
                <div>
                  <div className="prof-name">Theatre Guest</div>
                  <div className="prof-sub">Not signed in</div>
                </div>
              </div>
              <div className="hctrl-div"></div>
              <a href="#" className="hctrl-item">My Watchlist</a>
              <a href="#" className="hctrl-item">My Reviews</a>
              <a href="#" className="hctrl-item">Booking History</a>
              <div className="hctrl-div"></div>
              <a href="#" className="hctrl-item">Sign In</a>
              <a href="#" className="hctrl-item">Create Account</a>
              <div className="hctrl-div"></div>
              <a href="#" className="hctrl-item hctrl-item-sm">Submit a Listing</a>
              <a href="#" className="hctrl-item hctrl-item-sm">Contact</a>
            </div>
          </div>

          {/* Theme */}
          <button className="hbtn" onClick={toggle} aria-label="Toggle theme">
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </header>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}
