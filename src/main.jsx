import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { site, categories } from './data';
import './styles.css';

// Animates its children in when they scroll into view.
function Reveal({ children, from = 'up', delay = 0, className = '' }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${from} ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Home() {
  const bg = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = () => { if (bg.current) bg.current.style.transform = `translateY(${window.scrollY * 0.4}px)`; };
    addEventListener('scroll', move, { passive: true });
    return () => removeEventListener('scroll', move);
  }, []);
  const toWork = () => document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
  return (
    <>
      <header className="hero">
        <div className="hero-bg" ref={bg}><img src={site.heroImage} alt="" /></div>
        <h1>{site.name}<span>Photography</span></h1>
        <button className="scroll" onClick={toWork}>Scroll<i /></button>
      </header>
      <main id="work" className="work">
        <Reveal><h2>Choose your occasion</h2></Reveal>
        <div className="collage">
          {categories.map((c, i) => (
            <Reveal key={c.slug} from={i % 2 ? 'right' : 'left'} delay={i * 120} className="tile">
              <Link to={`/gallery/${c.slug}`}>
                <img src={c.photos[0]} alt={`${c.title} sample`} />
                <b>{c.title}</b><small>See more photos</small>
              </Link>
            </Reveal>
          ))}
        </div>
      </main>
    </>
  );
}

function Gallery() {
  const { slug } = useParams();
  const cat = categories.find((c) => c.slug === slug);
  const [open, setOpen] = useState(null);
  useEffect(() => { setOpen(null); }, [slug]);
  const n = cat?.photos.length ?? 0;
  const step = (d) => setOpen((o) => (o + d + n) % n);
  useEffect(() => {
    if (open === null) return;
    const key = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open, n]);
  if (!cat) return <main className="gallery"><h1>Page not found</h1><Link to="/">Back to home</Link></main>;
  return (
    <main className="gallery">
      <Link to="/">Back to home</Link>
      <h1>{cat.title}</h1>
      <p>{cat.text}</p>
      <nav>{categories.map((c) => <Link key={c.slug} to={`/gallery/${c.slug}`} className={c.slug === slug ? 'on' : ''}>{c.title}</Link>)}</nav>
      <div className="masonry" key={slug}>
        {cat.photos.map((p, i) => (
          <Reveal key={p} delay={(i % 3) * 100}>
            <button onClick={() => setOpen(i)}><img src={p} alt={`${cat.title} ${i + 1}`} /></button>
          </Reveal>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <img key={open} src={cat.photos[open]} alt="" onClick={(e) => { e.stopPropagation(); step(1); }} />
          <button autoFocus>Close</button>
        </div>
      )}
    </main>
  );
}

function Footer() {
  return (
    <footer>
      <Reveal className="card">
        <h2>Let’s talk about your day</h2>
        <div>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`}><b>Contact</b>{site.phone}</a>
          <a href={site.instagram} target="_blank" rel="noreferrer"><b>Instagram</b>@satyavijayranephotgraphy</a>
          <a
  href={`https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello, I have a query about your photography services.')}`}
  target="_blank"
  rel="noreferrer"
>
  <b>Query</b>Chat on WhatsApp
</a>
        </div>
        <p>© {new Date().getFullYear()} {site.name} Photography, {site.location}</p>
      </Reveal>
    </footer>
  );
}

function App() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);<a href={`mailto:${site.email}?subject=Photography query`}><b>Query</b>{site.email}</a>
  return (
    <>
      <div className="page" key={pathname}>
        <Routes>
          <Route path="/gallery/:slug" element={<Gallery />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
