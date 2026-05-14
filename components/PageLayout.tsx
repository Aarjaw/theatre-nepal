'use client';
import { ReactNode } from 'react';

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="page-body" id="page-body">
      <div className="content">
        <div className="content-inner">
          {children}
        </div>
      </div>
    </div>
  );
}
