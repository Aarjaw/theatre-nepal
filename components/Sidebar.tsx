'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect, KeyboardEvent } from 'react';
import { SearchIcon } from './icons';

interface SidebarProps { open: boolean; onClose: () => void; }

const sections = [
  {
    id: 'sm0', label: 'Plays',
    links: [
      { href: '/plays', label: 'All Plays' },
      { href: '/plays?status=showing', label: 'Currently Showing' },
      { href: '/plays?status=upcoming', label: 'Coming Soon' },
      { href: '/plays?status=archive', label: 'Archive' },
      { href: '/plays?genre=all', label: 'By Genre' },
    ],
  },
  {
    id: 'sm1', label: 'Theatre Houses',
    links: [
      { href: '/theatre-houses', label: 'All Houses' },
      { href: '/theatre-house', label: 'Gurukul' },
      { href: '/theatre-house', label: 'Mandala Theatre' },
      { href: '/theatre-house', label: 'Shilpee Theatre' },
      { href: '/theatre-house', label: 'National Dance Theatre' },
      { href: '/theatre-house', label: 'Aarohan Gurukul' },
    ],
  },
  {
    id: 'sm2', label: 'Groups',
    links: [
      { href: '/groups', label: 'All Groups' },
      { href: '/groups?type=established', label: 'Established' },
      { href: '/groups?type=emerging', label: 'Emerging' },
      { href: '/groups?type=student', label: 'Student' },
    ],
  },
  {
    id: 'sm3', label: 'Artists', subLabel: 'By Discipline',
    links: [
      { href: '/artists', label: 'All Artists' },
    ],
    subLinks: [
      { href: '/artists?d=writers', label: 'Writers', sub: true },
      { href: '/artists?d=directors', label: 'Directors', sub: true },
      { href: '/artists?d=actors', label: 'Actors', sub: true },
      { href: '/artists?d=light', label: 'Light Designers', sub: true },
      { href: '/artists?d=set', label: 'Set Designers', sub: true },
      { href: '/artists?d=musicians', label: 'Musicians', sub: true },
    ],
  },
  {
    id: 'sm4', label: 'Writing',
    links: [
      { href: '/writing', label: 'All Writing' },
      { href: '/writing?type=essays', label: 'Essays' },
      { href: '/writing?type=reviews', label: 'Reviews' },
      { href: '/writing?type=interviews', label: 'Interviews' },
      { href: '/writing?type=features', label: 'Features' },
    ],
  },
  {
    id: 'sm5', label: 'Videos',
    links: [
      { href: '/videos', label: 'All Videos' },
      { href: '/videos?type=docs', label: 'Documentaries' },
      { href: '/videos?type=interviews', label: 'Interviews' },
      { href: '/videos?type=excerpts', label: 'Performance Excerpts' },
      { href: '/videos?type=bts', label: 'Behind the Scenes' },
    ],
  },
];

const pageToSection: Record<string, string> = {
  '/plays': 'sm0', '/play': 'sm0',
  '/theatre-houses': 'sm1', '/theatre-house': 'sm1',
  '/groups': 'sm2', '/group': 'sm2',
  '/artists': 'sm3', '/artist': 'sm3',
  '/writing': 'sm4', '/blog': 'sm4',
  '/videos': 'sm5', '/video': 'sm5',
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [searchVal, setSearchVal] = useState('');
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

  // Determine active section
  const activeSection = Object.entries(pageToSection).find(([p]) => pathname.startsWith(p))?.[1] || 'sm0';
  const [openSection, setOpenSection] = useState(activeSection);

  function toggleSection(id: string) {
    setOpenSection(s => s === id ? '' : id);
  }

  function handleSidebarSearch(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && searchVal.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchVal.trim())}`);
      onClose();
    }
  }

  const sidebarClass = [
    'left-sidebar',
    open ? 'mobile-open' : 'collapsed',
  ].join(' ');

  return (
    <>
      {open && <div className="sidebar-overlay active" onClick={onClose} />}
      <aside className={sidebarClass} id="leftSidebar">
        {sections.map((sec, idx) => (
          <div key={sec.id} className={`sidebar-section${idx === 0 ? ' sidebar-section--top' : ''}`}>
            <button
              className={`menu-head${openSection === sec.id ? ' open' : ''}`}
              onClick={() => toggleSection(sec.id)}
            >
              <span className="mhead-label">{sec.label}</span>
              <span className="menu-arrow">▾</span>
            </button>
            <div className={`menu-body${openSection === sec.id ? ' open' : ''}`}>
              {sec.links.map(l => (
                <Link
                  key={l.label} href={l.href}
                  className={`menu-link${pathname === l.href ? ' active' : ''}`}
                  onClick={onClose}
                >{l.label}</Link>
              ))}
              {sec.subLabel && <span className="sub-section-label">{sec.subLabel}</span>}
              {sec.subLinks?.map(l => (
                <Link
                  key={l.label} href={l.href}
                  className={`menu-link sub${pathname === l.href ? ' active' : ''}`}
                  onClick={onClose}
                >{l.label}</Link>
              ))}
            </div>
          </div>
        ))}
        <div className="sidebar-search">
          <span className="sidebar-search-icon"><SearchIcon /></span>
          <input
            type="text"
            placeholder="Search…"
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            onKeyDown={handleSidebarSearch}
            aria-label="Search"
          />
        </div>
      </aside>
    </>
  );
}
