import { Link } from 'react-router-dom';
import { Github, Twitter, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-canvas border-t border-divider pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div className="max-w-xs">
            <Link to="/" className="text-xl font-medium tracking-tight mb-6 block uppercase">
              Modern Journal
            </Link>
            <p className="text-ink-muted text-sm font-light leading-relaxed">
              Curated perspectives on the intersection of design, technology, and culture.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 sm:gap-24">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink mb-6">Explore</h3>
              <ul className="space-y-4 text-[11px] font-medium uppercase tracking-widest text-ink-subtle">
                <li><Link to="/" className="hover:text-ink transition-colors">Journal</Link></li>
                <li><Link to="/blog" className="hover:text-ink transition-colors">Archive</Link></li>
                <li><Link to="/about" className="hover:text-ink transition-colors">About</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink mb-6">Social</h3>
              <ul className="space-y-4 text-[11px] font-medium uppercase tracking-widest text-ink-subtle">
                <li><a href="#" className="hover:text-ink transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-ink transition-colors">Substack</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1 border-t border-divider pt-12 md:border-none md:pt-0">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink mb-6">Studio</h3>
               <p className="font-serif italic text-sm text-ink-muted">London & San Francisco</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-divider text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
          <p>© {currentYear} Modern Journal. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-ink transition-colors">Terms</a>
            <a href="#" className="hover:text-ink transition-colors">Privacy</a>
            <a href="#" className="hover:text-ink transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
