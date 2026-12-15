import React, { useState, useEffect, useRef, useContext, createContext } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring, useReducedMotion, useMotionValueEvent, useAnimationFrame, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ArrowRight, Play, X, Menu, Mail, MapPin, Linkedin, Github, Download, Pause, Search, Plus, Minus, ChevronLeft, ChevronRight, ExternalLink, LayoutGrid, GalleryHorizontal } from 'lucide-react';
import T from '@content';
import brands from './data/brands.json';
import ControlLoop from './loop.jsx';
import './styles.css';
import './i18n.css';
import './extra.css';

// Featured projects come first in the row.
const archive = [...T.projects].sort((a, b) => Boolean(b.featured) - Boolean(a.featured));

const MotionContext = createContext(true);
const EASE = [0.22, 1, 0.36, 1];
const categories = [T.work.all, ...new Set(archive.map(p => p.category))];
const featured = archive.filter(p => p.featured).slice(0, 3);
const experiences = T.journey.experiences;
const certificates = [];
const awards = [];
const linkedin = T.contact.linkedin;
const github = T.contact.github;
const trainings = archive.filter(p => p.category === T.work.trainingCategory).length;

function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const enabled = useContext(MotionContext);
  const Component = motion[as];
  return <Component className={className} initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.12 }} transition={{ duration: enabled ? 0.75 : 0, delay, ease: EASE }}>{children}</Component>;
}

function MediaImage({ src, alt, className = '', priority = false, ...props }) {
  const [state, setState] = useState('loading');
  const imgRef = useRef(null);
  useEffect(() => {
    const img = imgRef.current;
    // Cached images can finish before React attaches onLoad.
    setState(img?.complete ? (img.naturalWidth ? 'loaded' : 'error') : 'loading');
  }, [src]);
  return <span className={`media-image ${state} ${className}`}>
    {state === 'error' && <span className="image-fallback"><span className="display">{T.fallback.mark}</span><span>{T.fallback.text}</span></span>}
    <img ref={imgRef} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} width="960" height="600" onLoad={() => setState('loaded')} onError={e => {
      if (e.currentTarget.src.includes('maxresdefault.jpg')) e.currentTarget.src = e.currentTarget.src.replace('maxresdefault.jpg', 'hqdefault.jpg');
      else setState('error');
    }} {...props} />
  </span>;
}

function Magnetic({ children, className = '', ...props }) {
  const enabled = useContext(MotionContext);
  const x = useSpring(0, { stiffness: 220, damping: 20 });
  const y = useSpring(0, { stiffness: 220, damping: 20 });
  return <motion.a className={className} style={{ x, y }} onPointerMove={e => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.12); y.set((e.clientY - r.top - r.height / 2) * 0.2);
  }} onPointerLeave={() => { x.set(0); y.set(0); }} {...props}>{children}</motion.a>;
}

function Header({ enabled, onToggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    // The last section can be too short to reach the top, so the page end counts as reaching it.
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      const passed = sections.filter(el => el.getBoundingClientRect().top < window.innerHeight * 0.35);
      setActive((atEnd ? sections.at(-1) : passed.at(-1) || sections[0]).id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, []);
  return <header className="site-header">
    <a className="wordmark" href="#home" aria-label={T.homeAria}>{T.wordmark}<span>{T.wordmarkMark}</span></a>
    <nav className="desktop-nav" aria-label={T.navAria}>{T.nav.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{label}</a>)}</nav>
    <div className="header-actions"><a className="lang-switch" href={T.langSwitch.href} hrefLang={T.langSwitch.hreflang} lang={T.langSwitch.hreflang} aria-label={T.langSwitch.aria}>{T.langSwitch.label}</a><button className="motion-toggle" onClick={onToggle} aria-label={enabled ? T.motion.pause : T.motion.play} aria-pressed={!enabled}>{enabled ? <Pause size={13} /> : <Play size={13} />}<span>{T.motion.label} {enabled ? T.motion.on : T.motion.off}</span></button><a className="header-contact" href="#contact">{T.letsTalk} <ArrowUpRight size={16} /></a><button className="menu-toggle icon-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? T.menuClose : T.menuOpen}>{open ? <X /> : <Menu />}</button></div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-menu" aria-label={T.mobileNavAria} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{T.mobileNav.map(([id, label], i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}<ArrowUpRight size={18} /></a>)}</motion.nav>}</AnimatePresence>
  </header>;
}

function Hero({ onProject }) {
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const H = T.hero;
  return <section id="home" className="hero" ref={ref}>
    <div className="hero-top"><span>{H.topline[0]}<br/><span className="muted">{H.topline[1]}</span></span><span className="availability"><i />{H.status}</span></div>
    <motion.div className="hero-title display" aria-hidden="true" style={enabled ? { y: titleY } : {}} initial={enabled ? { clipPath: 'inset(0 0 100% 0)' } : false} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.4, ease: EASE }}>{H.title}</motion.div>
    <motion.div className="hero-portrait" style={enabled ? { y: portraitY, scale: portraitScale } : {}} initial={enabled ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}><img src={H.portrait} alt={H.portraitAlt} width="1024" height="1536" fetchPriority="high" /></motion.div>
    <motion.div className="hero-intro" style={enabled ? { y: copyY } : {}} initial={enabled ? { opacity: 0, x: -35 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: EASE }}>
      <p className="handwriting">{H.hello}</p><h1 className="display">{H.name}<span>.</span></h1><p className="hero-role">{H.roleLines[0]} <br />{H.roleLines[1]}</p><p className="hero-description">{H.tagline}<br />{H.intro}</p>
      <Magnetic href="#portfolio" className="primary-link">{H.cta} <ArrowDown size={17}/></Magnetic>
      <span className="hero-location"><MapPin size={12} /> {H.location}</span>
    </motion.div>
    <motion.div className="hero-side" initial={enabled ? { opacity: 0, x: 30 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.55, ease: EASE }}>
      <div className="hero-manifesto"><span className="crosshair" aria-hidden="true">✳</span><p>{H.manifesto[0]}<br />{H.manifesto[1]}</p></div>
      <div className="hero-stats"><div><span className="display">{archive.length - trainings}</span><p>{H.stats.projects[0]}<br/>{H.stats.projects[1]}</p></div><div><span className="display">{experiences.length}</span><p>{H.stats.roles[0]}<br/>{H.stats.roles[1]}</p></div><div className="hero-award-stat"><span className="display">{trainings}</span><a href="#portfolio" aria-label={H.stats.trainingsAria}>{H.stats.trainings}<ArrowUpRight size={12}/></a></div>{T.cv && <a href={T.cv} download><Download size={16}/><span>{H.cvLabel}</span></a>}</div>
    </motion.div>
    <div className="hero-bottom"><button className="reel-button" onClick={() => onProject(featured[0])}><span className="play-circle"><ArrowUpRight size={12} /></span>{H.reel.label}<span className="muted">{H.reel.sub}</span></button><span className="hero-scroll">{H.scroll} <ArrowDown size={13}/></span><span className="edition">{H.edition}</span></div>
  </section>;
}

function ProjectCard({ project, index, onOpen }) {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const video = ['youtube', 'drive'].includes(project.type);
  return <motion.article ref={ref} className="project-card" layout initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.08 }} transition={{ duration: enabled ? 0.6 : 0, delay: (index % 3) * 0.06, ease: EASE }} exit={{ opacity: 0, scale: 0.96 }}>
    <button className="project-open" onClick={() => onOpen(project)} aria-label={T.work.open(project.title)}><motion.div className="project-picture" style={enabled ? { y } : {}}><MediaImage src={project.image} alt={project.title} style={{ objectPosition: project.focus }}/></motion.div><span className="project-type">{project.type === 'render' ? T.work.types.render : video ? T.work.types.video : project.type === 'website' ? T.work.types.website : T.work.types.image}</span><span className="project-hover">{video ? <Play fill="currentColor" size={18}/> : <ArrowUpRight size={22}/>}</span><span className="project-frame" aria-hidden="true" /></button>
    <button className="project-caption" onClick={() => onOpen(project)}><span className="project-number display">{String(index + 1).padStart(2, '0')}</span><span><h3>{project.title}</h3><span className="project-category">{project.category}{project.year ? ` / ${project.year}` : ''}</span></span><ArrowUpRight size={20}/></button>
  </motion.article>;
}

function BrandStrip() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const loopWidth = useRef(0);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    if (!ref.current || showAll) return;
    const update = () => { loopWidth.current = ref.current?.querySelector('.brand-set')?.getBoundingClientRect().width || 0; };
    const observer = new ResizeObserver(update);
    observer.observe(ref.current); update();
    return () => observer.disconnect();
  }, [showAll]);
  useAnimationFrame((time, delta) => {
    if (!enabled || paused || interacting || !inView || showAll || !ref.current || !loopWidth.current) return;
    const el = ref.current;
    el.scrollLeft += Math.min(delta, 40) * 0.038;
    if (el.scrollLeft >= loopWidth.current) el.scrollLeft -= loopWidth.current;
  });
  const move = direction => { setPaused(true); ref.current?.scrollBy({ left: direction * ref.current.clientWidth * .7, behavior: enabled ? 'smooth' : 'instant' }); };
  return <Reveal className="brand-section"><div className="brand-heading"><p>BEEN PART OF<br/><strong>THE BIGGER PICTURE.</strong></p><div><button className="brand-all" onClick={() => setShowAll(v => !v)} aria-expanded={showAll} aria-controls="brand-collection">{showAll ? 'TAMPILKAN DERET' : `LIHAT SEMUA (${brands.length})`}{showAll ? <Minus size={14}/> : <Plus size={14}/>}</button>{!showAll && <><button className="icon-button brand-pause" aria-label={paused ? 'Putar animasi logo' : 'Jeda animasi logo'} aria-pressed={paused} onClick={() => setPaused(v => !v)}>{paused ? <Play size={13}/> : <Pause size={13}/>}</button><button className="icon-button" onClick={() => move(-1)} aria-label="Logo sebelumnya"><ChevronLeft size={17}/></button><button className="icon-button" onClick={() => move(1)} aria-label="Logo selanjutnya"><ChevronRight size={17}/></button></>}</div></div><div id="brand-collection" className={showAll ? 'brand-full-grid' : 'brand-viewport'} ref={ref} onPointerEnter={e => { if(e.pointerType==='mouse') setInteracting(true); }} onPointerLeave={() => setInteracting(false)} onPointerDown={() => setPaused(true)} onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }} tabIndex={showAll ? undefined : 0} role={showAll ? 'list' : 'region'} aria-label="Logo brand dan institusi, geser untuk melihat semuanya">
      {showAll ? brands.map(b => <div className="brand-logo" key={b.file} role="listitem"><img src={`./Asset/svg/brand/${b.file}`} alt={b.name} title={b.name} width="150" height="60" loading="lazy"/><span>{b.name}</span></div>) : <div className="brand-rail">{[0,1].map(copy => <div className="brand-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>{brands.map(b => <div className="brand-logo" key={b.file}><img src={`./Asset/svg/brand/${b.file}`} alt={copy ? '' : b.name} title={b.name} width="150" height="60" loading="lazy" draggable="false"/></div>)}</div>)}</div>}
    </div></Reveal>;
}

// One row that slides sideways (swipe, mouse drag, arrows, or keyboard), or a grid with every item.
function useRail(count) {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const [all, setAll] = useState(false);
  const [pos, setPos] = useState({ left: 0, size: 1 });
  const measure = React.useCallback(() => {
    const el = ref.current; if (!el) return;
    // scrollWidth also counts cards that are still animating, so the width comes from the layout itself.
    const first = el.firstElementChild, last = el.lastElementChild;
    const content = first ? last.offsetLeft + last.offsetWidth - first.offsetLeft + parseFloat(getComputedStyle(el).paddingRight) : 0;
    const width = Math.max(content, el.clientWidth);
    setPos({ left: el.scrollLeft / width, size: el.clientWidth / width });
  }, []);
  useEffect(() => {
    if (all || !ref.current) return;
    ref.current.scrollLeft = 0; measure();
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    // Filtered cards leave after their exit animation, so measure again once they are gone.
    const cards = new MutationObserver(measure);
    cards.observe(ref.current, { childList: true });
    return () => { observer.disconnect(); cards.disconnect(); };
  }, [all, count, measure]);
  const move = direction => ref.current?.scrollBy({ left: direction * ref.current.clientWidth * 0.8, behavior: enabled ? 'smooth' : 'instant' });
  const onPointerDown = e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = ref.current, startX = e.clientX, startLeft = el.scrollLeft;
    let dragged = false;
    const onMove = ev => {
      if (!dragged && Math.abs(ev.clientX - startX) < 6) return;
      dragged = true; el.classList.add('dragging'); el.scrollLeft = startLeft - (ev.clientX - startX);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
      el.classList.remove('dragging');
      if (!dragged) return;
      // A drag that ends on a card must not open it
      const stop = ev => { ev.stopPropagation(); ev.preventDefault(); };
      window.addEventListener('click', stop, { capture: true, once: true });
      setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 0);
    };
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  };
  const props = all ? {} : { onScroll: measure, onPointerDown, onDragStart: e => e.preventDefault() };
  return { ref, all, setAll, pos, move, props };
}

function RailControls({ rail }) {
  const R = T.work.rail, { all, setAll, pos, move } = rail, fits = pos.size > 0.995;
  return <div className="rail-controls">
    {!all && !fits && <><button className="icon-button" onClick={() => move(-1)} disabled={pos.left < 0.005} aria-label={R.previous}><ChevronLeft size={18}/></button><button className="icon-button" onClick={() => move(1)} disabled={pos.left + pos.size > 0.995} aria-label={R.next}><ChevronRight size={18}/></button></>}
    {(all || !fits) && <button className="text-link rail-toggle" onClick={() => setAll(!all)} aria-pressed={all}>{all ? R.slide : R.all}{all ? <GalleryHorizontal size={17}/> : <LayoutGrid size={17}/>}</button>}
  </div>;
}

function RailProgress({ rail }) {
  if (rail.all || rail.pos.size > 0.995) return null;
  return <div className="rail-progress" aria-hidden="true"><span style={{ width: `${rail.pos.size * 100}%`, left: `${rail.pos.left * 100}%` }}/></div>;
}

function Portfolio({ onProject }) {
  const [category, setCategory] = useState(T.work.all);
  const [query, setQuery] = useState('');
  const results = archive.filter(p => (category === T.work.all || p.category === category) && `${p.title} ${p.category} ${p.role} ${p.tools.join(' ')}`.toLowerCase().includes(query.toLowerCase()));
  const rail = useRail(category + query + results.length);
  return <section id="portfolio" className="portfolio section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">{T.work.eyebrow}</span><h2>{T.work.title}<span className="accent">.</span></h2></div><RailControls rail={rail}/></Reveal>
    <Reveal className="portfolio-toolbar">
      <div className="filters" role="group" aria-label={T.work.filtersAria}>
        {categories.map(c => <button key={c} className={category === c ? 'selected' : ''} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}{c === category && <motion.span className="filter-line" layoutId="filter-line"/>}</button>)}
      </div>
      <label className="search-box"><Search size={15}/><span>{T.work.search}</span><input aria-label={T.work.searchAria} type="search" placeholder={T.work.placeholder} value={query} onChange={e => setQuery(e.target.value)}/></label>
    </Reveal>
    <motion.div ref={rail.ref} className={rail.all ? 'project-grid' : 'project-grid rail'} layout layoutScroll {...rail.props}><AnimatePresence mode="popLayout">{results.map((p, i) => <ProjectCard key={p.category + p.title + p.media} project={p} index={i} onOpen={onProject}/>)}</AnimatePresence></motion.div>
    <RailProgress rail={rail}/>
    {results.length === 0 && <div className="empty-state"><p>{T.work.empty(query)}</p><button className="text-link" onClick={() => { setQuery(''); setCategory(T.work.all); }}>{T.work.reset} <X size={15}/></button></div>}
  </section>;
}

const processSteps = T.about.process;
function Awards({onProject}) {
  const [expanded,setExpanded] = useState(false);
  const laurelPath = 'M48 94C8 68 9 30 35 5M22 61C8 60 3 49 3 44c12 0 19 6 19 17zm-5-19C5 35 6 23 8 19c11 5 13 14 9 23zm7-20C15 12 20 3 24 0c7 8 6 16 0 22zM31 79C17 79 8 70 7 64c13-2 22 4 24 15zm-3-18c-5-10-2-19 7-25 5 11 1 20-7 25zm10 24c-6-11-4-20 5-27 6 9 5 20-5 27z';
  return <section id="awards" className={`recognition section-wrap ${expanded ? 'awards-expanded' : ''}`}>
    <Reveal className="recognition-intro">
      <span className="eyebrow">RECOGNITION & AWARDS</span>
      <h2 className="display">THE WORK.<br/><span className="accent">THE RECOGNITION.</span></h2>
      <div className="award-total">
        <svg viewBox="0 0 60 100" aria-hidden="true"><path d={laurelPath} fill="currentColor"/></svg>
        <span className="display">10<span>+</span></span>
        <svg viewBox="0 0 60 100" aria-hidden="true"><g transform="translate(60 0) scale(-1 1)"><path d={laurelPath} fill="currentColor"/></g></svg>
        <span className="award-total-label">AWARDS WON</span>
      </div>
      <p>Cerita yang dibuat dengan sepenuh hati.<br/>Penghargaan yang jadi alasan untuk terus berkarya.</p>
      <button className="text-link award-proof" onClick={()=>onProject({...certificates[0],type:'image',media:certificates[0].image,category:'Award',description:'Juara 1 Movie Event, 2025.'})}>LIHAT SERTIFIKAT<ArrowUpRight size={18}/></button>
    </Reveal>
    <div className="recognition-list">
      <div className="recognition-list-head"><span>SELECTED RECOGNITION</span><span>2020 – 2025</span></div>
      <ol id="recognition-list">{awards.map((award,i)=><Reveal as="li" className={`recognition-row ${i>2?'additional-award':''}`} key={award.year} delay={i*.045}>
        <span className="award-index">0{i+1}</span>
        <div><h3>{award.title}</h3><p>{award.event}</p></div>
        <span className="award-year display">{award.year}</span>
      </Reveal>)}</ol>
      <button className="award-expand" aria-expanded={expanded} aria-controls="recognition-list" onClick={()=>setExpanded(v=>!v)}>{expanded?'Ringkas penghargaan':'Lihat penghargaan lainnya'}{expanded?<Minus size={16}/>:<Plus size={16}/>}</button>
    </div>
  </section>;
}
function Breakdown() {
  const scene = featured.find(p => p.type === 'render');
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const [manual, setManual] = useState(false);
  const [cut, setCut] = useState(65);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', v => { if (!manual && enabled) setCut(Math.round(90 - v * 80)); });
  const titleX = useTransform(scrollYProgress, [0, 1], [30, -30]);
  if (!scene) return null;
  const resize = url => url.replace('/upload/', '/upload/c_scale,w_1200,q_auto,f_auto/');
  return <section className="breakdown section-wrap" ref={ref} aria-labelledby="breakdown-title"><Reveal className="breakdown-copy"><span className="eyebrow">A LOOK UNDER THE SURFACE</span><motion.h2 id="breakdown-title" className="display" style={enabled ? { x: titleX } : {}}>FROM RAW.<br/><span className="accent">TO REAL.</span></motion.h2><p>Satu scene. Berlapis proses.<br/>Lihat bagaimana sebuah 3D environment berubah dari bentuk dasar menjadi dunia yang hidup.</p><span className="breakdown-credit">CYBERPUNK ENVIRONMENT / 2025<br/>3D ARTIST · LIGHTING · RENDERING</span></Reveal><Reveal className="comparison"><div className="comparison-stage" style={{'--cut': `${enabled || manual ? cut : 50}%`}}><MediaImage src={resize(scene.renders[0].solid)} alt="Cyberpunk environment sebelum material dan pencahayaan"/><div className="comparison-final"><MediaImage src={resize(scene.renders[0].final)} alt="Cyberpunk environment hasil render akhir"/></div><span className="comparison-label raw-label">SOLID VIEW</span><span className="comparison-label final-label">FINAL RENDER</span><div className="comparison-divider"><span><ChevronLeft size={14}/><ChevronRight size={14}/></span></div><input aria-label="Perbandingan sebelum dan sesudah render" aria-valuetext={`${cut}% solid, ${100-cut}% final render`} type="range" min="0" max="100" value={cut} onChange={e => { setManual(true); setCut(Number(e.target.value)); }}/></div><div className="comparison-caption"><span>GESER UNTUK MELIHAT PROSESNYA</span><span>DRAG / SCROLL</span></div></Reveal></section>;
}
function About() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 75%'] });
  return <section id="about" className="about section-wrap" ref={ref}>
    <Reveal className="about-lead"><div><span className="eyebrow">{T.about.eyebrow}</span><h2 className="display">{T.about.title[0]}<br/>{T.about.title[1]}<span className="accent">{T.about.title[2]}</span></h2></div><p>{T.about.text}</p></Reveal>
    <div className="studio-grid">
      <Reveal className="education-panel"><h3 className="panel-heading">{T.about.panelHeading}</h3><p className="eyebrow accent">{T.about.eduLabel}</p>{T.about.education.map(e => <div className="education-row" key={e.title}><strong>{e.title}</strong>{e.meta && <span>{e.meta}</span>}<p>{e.text}</p></div>)}<p className="eyebrow accent skills-heading">{T.about.toolkitLabel}</p><div className="skill-tags">{T.about.skills.map(s => <span key={s}>{s}</span>)}</div></Reveal>
      <div className="process-panel"><Reveal><h3 className="panel-heading">{T.about.processHeading}</h3></Reveal><div className="process-list"><div className="process-track"><motion.div style={{ scaleY: enabled ? scrollYProgress : 1 }}/></div>{processSteps.map(([num, title, text], i) => <Reveal key={num} className="process-row" delay={i * 0.035}><span className="process-num display">{num}</span><span className="process-node"/><div><h4>{title}</h4><p>{text}</p></div></Reveal>)}</div></div>
      <Reveal className="quote-panel"><span className="quote-mark display">“</span><blockquote>{T.about.quote.lines[0]} <br/>{T.about.quote.lines[1]} <br/><em>{T.about.quote.em[0]} <br/>{T.about.quote.em[1]}</em></blockquote><span className="handwriting">{T.about.quote.sign}</span><div className="quote-bottom">{T.about.quote.bottom[0]}<br/>{T.about.quote.bottom[1]}<span className="quote-symbol" aria-hidden="true">✳</span></div></Reveal>
    </div>
  </section>;
}

function Journey({ onProject }) {
  const [open, setOpen] = useState(0);
  return <section id="experience" className="journey section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">{T.journey.eyebrow}</span><h2>{T.journey.title}<span className="accent">.</span></h2></div>{T.cv && <a className="text-link" href={T.cv} download>{T.journey.resume}<Download size={16}/></a>}</Reveal>
    <div className="journey-grid"><div className="experience-list">{experiences.map((job, i) => <Reveal className={`experience-row ${open === i ? 'is-open' : ''}`} key={job.title}><button aria-expanded={open === i} aria-controls={`job-${i}`} onClick={() => setOpen(open === i ? null : i)}><span className="experience-date">{job.date}</span><span><h3>{job.title}</h3><span className="experience-place">{job.place}</span></span>{open === i ? <Minus size={18}/> : <Plus size={18}/>}</button><AnimatePresence initial={false}>{open === i && <motion.div id={`job-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}><p>{job.text}</p>{job.image && <figure className="experience-photo"><MediaImage src={job.image} alt={job.caption}/><figcaption>{job.caption}</figcaption></figure>}</motion.div>}</AnimatePresence></Reveal>)}</div>
    <Reveal className="awards-panel"><p className="eyebrow">{T.journey.milestonesEyebrow}</p><h3 className="display">{T.journey.milestonesTitle[0]}<br/><span className="accent">{T.journey.milestonesTitle[1]}</span></h3><div className="award-list">{T.journey.milestones.map((m, i) => <button key={m.title} onClick={() => onProject(archive.find(p => p.title === m.project))}><span>{String(i + 1).padStart(2, '0')}</span><span>{m.title}<small>{m.year}</small></span><ArrowUpRight size={19}/></button>)}</div></Reveal></div>
  </section>;
}

function Contact({ onProject }) {
  const C = T.contact;
  return <section id="contact" className="contact section-wrap">
    <div className="contact-grid"><Reveal className="contact-intro"><span className="eyebrow">{C.eyebrow}</span><h2 className="display">{C.title[0]}<br/>{C.title[1]}<span className="accent">.</span></h2><p>{C.text[0]}<br/>{C.text[1]}</p><Magnetic href={`mailto:${C.email}`} className="contact-cta"><span className="round-arrow"><ArrowUpRight size={21}/></span>{C.cta}</Magnetic></Reveal>
    <Reveal className="contact-links" delay={0.1}><a href={`mailto:${C.email}`}><Mail/><span><small>{C.emailLabel}</small>{C.email}</span><ArrowUpRight size={16}/></a>{linkedin.url && <a href={linkedin.url} target="_blank" rel="noopener noreferrer"><Linkedin/><span><small>{linkedin.label}</small>{linkedin.handle}</span><ArrowUpRight size={16}/></a>}{github.url && <a href={github.url} target="_blank" rel="noopener noreferrer"><Github/><span><small>{github.label}</small>{github.handle}</span><ArrowUpRight size={16}/></a>}<div><MapPin/><span><small>{C.basedLabel}</small>{C.based}</span></div></Reveal>
    <Reveal className="contact-reel" delay={0.2}><button onClick={() => onProject(featured[0])} aria-label={C.card.aria}><div className="reel-screen"><span className="reel-screen-top">{C.card.top}<span>{C.card.topSub}</span></span><MediaImage src={featured[0]?.image} alt={featured[0]?.title}/><span className="reel-screen-title display">{C.card.title[0]}<br/><span>{C.card.title[1]}</span></span><span className="play-circle"><ArrowUpRight size={18}/></span></div><span className="reel-caption">{C.card.caption}</span></button></Reveal></div>
  </section>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const [renderMode, setRenderMode] = useState('final');
  const [shot, setShot] = useState(0);
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const [retried, setRetried] = useState(0);
  const enabled = useContext(MotionContext);
  const activeShot = project.type === 'render' ? project.renders[shot] : null;
  const embedType = activeShot?.video ? 'youtube' : activeShot?.drive ? 'drive' : project.type;
  const embedMedia = activeShot?.video || activeShot?.drive?.match(/\/d\/([^/]+)/)?.[1] || project.media;
  const isVideo = ['youtube', 'drive'].includes(embedType);
  const availableModes = [['layout', 'Layout'], ['solid', 'Solid'], ['material', 'Material'], ['lighting', 'Lighting'], ['final', 'Final render']].filter(([mode]) => activeShot?.[mode] && !(mode === 'solid' && activeShot.hideSolidMode));
  const effectiveMode = activeShot?.[renderMode] ? renderMode : availableModes[0]?.[0];
  const rendered = activeShot?.[effectiveMode] || activeShot?.image || project.image;
  const sourceUrl = embedType === 'youtube' ? `https://www.youtube.com/watch?v=${embedMedia}` : embedType === 'drive' ? `https://drive.google.com/file/d/${embedMedia}/view` : project.type === 'render' ? rendered : project.media || project.image;
  const caption = project.renders?.[shot]?.caption;
  const changeShot = next => { setMediaLoaded(false); setMediaFailed(false); setShot(next); };
  useEffect(() => {
    const previous = document.activeElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.focus();
    const listener = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const nodes = [...ref.current.querySelectorAll('button, a[href], input, select, textarea, iframe')].filter(n => !n.disabled && n.getClientRects().length);
        const first = nodes[0]; const last = nodes.at(-1);
        if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', listener);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', listener); previous?.focus(); };
  }, [onClose]);
  useEffect(() => {
    if (!isVideo) return;
    const timer = setTimeout(() => { if (!mediaLoaded) setMediaFailed(true); }, 14000);
    return () => clearTimeout(timer);
  }, [mediaLoaded, retried, isVideo, embedMedia]);
  return <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <motion.div ref={ref} className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex="-1" initial={enabled ? { y: 45, scale: 0.97 } : false} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      <div className="dialog-heading"><span className="eyebrow">{project.category} {project.year && ` / ${project.year}`}</span><button onClick={onClose} className="icon-button" aria-label={T.dialog.close}><X/></button></div>
      <div className={`dialog-media ${!isVideo ? 'still' : ''}`}>
        {isVideo ? <>{!mediaLoaded && <div className="media-loading" role="status">{mediaFailed ? <><p>{T.dialog.failed}</p><button className="outline-button" onClick={() => { setMediaFailed(false); setMediaLoaded(false); setRetried(v => v + 1); }}>{T.dialog.retry}</button></> : <><span className={enabled ? 'loading-ring' : 'loading-ring paused'}/><p>{T.dialog.loading}</p></>}</div>}<iframe key={`${embedMedia}-${retried}`} src={embedType === 'youtube' ? `https://www.youtube-nocookie.com/embed/${embedMedia}?autoplay=1&rel=0` : `https://drive.google.com/file/d/${embedMedia}/preview`} title={project.title} width="1280" height="720" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen onLoad={() => { setMediaLoaded(true); setMediaFailed(false); }} onError={() => setMediaFailed(true)}/></> : <MediaImage src={rendered} alt={caption || project.title} priority/>}
      </div>
      {caption && project.renders.length < 2 && <p className="shot-caption alone">{caption}</p>}
      {project.type === 'render' && (availableModes.length > 0 || project.renders.length > 1) && <div className="render-controls">{caption && <p className="shot-caption" aria-live="polite">{caption}</p>}{availableModes.length > 0 && <div role="group" aria-label={T.dialog.stagesAria}>{availableModes.map(([mode, label]) => <button key={mode} className={effectiveMode === mode ? 'selected' : ''} onClick={() => setRenderMode(mode)} aria-pressed={effectiveMode === mode}>{label}</button>)}</div>}{project.renders.length > 1 && <div className="shot-controls"><button className="icon-button" aria-label={T.dialog.prev} onClick={() => changeShot((shot - 1 + project.renders.length) % project.renders.length)}><ChevronLeft/></button><span>{T.dialog.shot} {shot + 1} / {project.renders.length}</span><button className="icon-button" aria-label={T.dialog.next} onClick={() => changeShot((shot + 1) % project.renders.length)}><ChevronRight/></button></div>}</div>}
      <div className="dialog-description"><div><h2 id="dialog-title">{project.title}</h2><p className="dialog-role"><span className="accent">{project.role}</span><span>{project.period}</span></p></div>{sourceUrl && <a className="outline-button" href={sourceUrl} target="_blank" rel="noopener noreferrer">{project.type === 'website' ? T.dialog.website : T.dialog.source}<ExternalLink size={15}/></a>}</div>
      <div className="dialog-detail">
        <div><h3>{project.category === T.work.trainingCategory ? T.dialog.goal : T.dialog.problem}</h3><p>{project.problem}</p><h3>{T.dialog.work}</h3><ul>{project.work.map(w => <li key={w}>{w}</li>)}</ul></div>
        <div><h3>{T.dialog.tools}</h3><div className="skill-tags">{project.tools.map(t => <span key={t}>{t}</span>)}</div>{project.result && <div className="dialog-result"><h3>{T.dialog.result}</h3><p>{project.result}</p></div>}</div>
      </div>
      {isVideo && <p className="embed-note">{T.dialog.embedNote}</p>}
    </motion.div>
  </motion.div>;
}

function App() {
  const reduced = useReducedMotion();
  const [motionOn, setMotionOn] = useState(() => { try { return localStorage.getItem(T.motionKey) !== 'off'; } catch { return true; } });
  const enabled = motionOn && !reduced;
  const [project, setProject] = useState(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  useEffect(() => { document.documentElement.dataset.motion = enabled ? 'on' : 'off'; }, [enabled]);
  const toggle = () => { setMotionOn(!motionOn); try { localStorage.setItem(T.motionKey, motionOn ? 'off' : 'on'); } catch {} };
  const close = React.useCallback(() => setProject(null), []);
  return <MotionContext.Provider value={enabled}>
    <MotionConfig reducedMotion={enabled ? 'user' : 'always'} transition={{ ease: EASE }}>
      <a className="skip-link" href="#portfolio">{T.skip}</a>
      <motion.div className="reading-progress" style={{ scaleX: enabled ? progress : scrollYProgress }}/>
      <Header enabled={enabled} onToggle={toggle}/>
      <main>
        <Hero onProject={setProject}/>
        <Portfolio onProject={setProject}/>
        {T.loop && <ControlLoop context={MotionContext} Reveal={Reveal} onOpen={() => setProject(archive.find(p => p.title === T.loop.project))}/>}
        <About/>
        <Journey onProject={setProject}/>
        <Contact onProject={setProject}/>
      </main>
      <footer className="footer">
        <a className="wordmark" href="#home">{T.wordmark}<span>{T.wordmarkMark}</span></a>
        <span>{T.footer.text(new Date().getFullYear())}</span>
        <div>
          {linkedin.url && <a href={linkedin.url} target="_blank" rel="noopener noreferrer" aria-label={linkedin.label}><Linkedin size={17}/></a>}
          {github.url && <a href={github.url} target="_blank" rel="noopener noreferrer" aria-label={github.label}><Github size={17}/></a>}
          <a href="#home" aria-label={T.footer.top}><ArrowUpRight size={18}/></a>
        </div>
      </footer>
      <AnimatePresence>{project && <ProjectDialog key={project.title} project={project} onClose={close}/>}</AnimatePresence>
    </MotionConfig>
  </MotionContext.Provider>;
}

createRoot(document.getElementById('root')).render(<App/>);
