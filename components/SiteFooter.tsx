import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <div className="footer-col-title">Navigate</div>
          <Link className="footer-link" href="/">Home</Link>
          <Link className="footer-link" href="/plays">Plays</Link>
          <Link className="footer-link" href="/theatre-houses">Theatre Houses</Link>
          <Link className="footer-link" href="/groups">Groups</Link>
          <Link className="footer-link" href="/artists">Artists</Link>
          <Link className="footer-link" href="/writing">Writing</Link>
          <Link className="footer-link" href="/videos">Videos</Link>
        </div>
        <div>
          <div className="footer-col-title">Artists</div>
          <Link className="footer-link" href="/artists">All Artists</Link>
          <Link className="footer-link" href="/artists?d=writers">Writers</Link>
          <Link className="footer-link" href="/artists?d=directors">Directors</Link>
          <Link className="footer-link" href="/artists?d=actors">Actors</Link>
          <Link className="footer-link" href="/artists?d=light">Light Designers</Link>
          <Link className="footer-link" href="/artists?d=set">Set Designers</Link>
          <Link className="footer-link" href="/artists?d=musicians">Musicians</Link>
        </div>
        <div>
          <div className="footer-col-title">Discover</div>
          <Link className="footer-link" href="/plays?status=showing">Currently Showing</Link>
          <Link className="footer-link" href="/plays?status=upcoming">Coming Soon</Link>
          <Link className="footer-link" href="/plays?status=archive">Archive</Link>
          <Link className="footer-link" href="/writing">Essays &amp; Writing</Link>
          <Link className="footer-link" href="/videos">Videos</Link>
        </div>
        <div>
          <div className="footer-col-title">About</div>
          <a className="footer-link" href="#">About This Project</a>
          <a className="footer-link" href="#">Submit a Listing</a>
          <a className="footer-link" href="#">Write a Review</a>
          <a className="footer-link" href="#">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2082 BS — Theatre in Nepal. An independent theatre directory.</span>
        <span>Kathmandu, Nepal</span>
      </div>
    </footer>
  );
}
