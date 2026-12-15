import React, { useState, useEffect, useRef, useContext } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import T from '@content';

const L = T.loop;
const HIL = L.stages.length - 1;
const STEP_MS = 3600;

// One period is 120 units wide, so a shift of 120 repeats without a visible jump.
const wave = phase => Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${i * 4} ${(30 - 20 * Math.sin((i * 4 / 120) * 2 * Math.PI - phase)).toFixed(1)}`).join('');
const PHASES = [0, 2 * Math.PI / 3, 4 * Math.PI / 3].map(wave);

// The thesis control loop: five steps on the microcontroller, then the simulated inverter and grid.
export default function ControlLoop({ context, Reveal, onOpen }) {
  const enabled = useContext(context);
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false);
  useEffect(() => {
    if (!enabled || chosen || !inView) return;
    const timer = setInterval(() => setActive(i => (i + 1) % L.stages.length), STEP_MS);
    return () => clearInterval(timer);
  }, [enabled, chosen, inView]);
  const choose = i => { setChosen(true); setActive(i); };
  const stage = L.stages[active];
  const button = i => ({ type: 'button', onClick: () => choose(i), 'aria-pressed': active === i, 'aria-controls': 'loop-detail', className: `loop-block ${active === i ? 'active' : ''}` });
  return <section className="loop section-wrap" aria-labelledby="loop-title" ref={ref}>
    <Reveal className="loop-heading">
      <div><span className="eyebrow">{L.eyebrow}</span><h2 id="loop-title" className="display">{L.title[0]}<br/>{L.title[1]}<span className="accent">{L.title[2]}</span></h2></div>
      <div><p>{L.text}</p><button className="text-link" onClick={onOpen}>{L.open}<ArrowUpRight size={18}/></button></div>
    </Reveal>
    <div className={`loop-board ${enabled && inView ? 'running' : ''}`}>
      <div className="loop-zone loop-mcu">
        <p className="loop-zone-name"><strong>{L.controller[0]}</strong><span>{L.controller[1]}</span></p>
        <ol>{L.stages.slice(0, HIL).map((s, i) => <li key={s.name}><button {...button(i)}><span className="loop-num display">{i + 1}</span><span className="loop-name">{s.name}</span><span className="loop-out">{s.out}</span></button></li>)}</ol>
      </div>
      <div className="loop-wires"><span className="loop-wire up"><i/><em>{L.wires[0]}</em></span><span className="loop-wire down"><i/><em>{L.wires[1]}</em></span></div>
      <div className="loop-zone loop-hil">
        <p className="loop-zone-name"><strong>{L.plant[0]}</strong><span>{L.plant[1]}</span></p>
        <button {...button(HIL)}>
          <span className="loop-num display">{HIL + 1}</span>
          <span className="loop-part">{L.parts[0]}</span>
          <span className="loop-wave" aria-hidden="true"><svg viewBox="0 0 360 60" preserveAspectRatio="none"><g>{PHASES.map((d, i) => <path key={i} d={d} className={`phase-${i}`}/>)}</g></svg></span>
          <span className="loop-part">{L.parts[1]}</span>
        </button>
      </div>
    </div>
    <div id="loop-detail" className="loop-detail" aria-live={chosen ? 'polite' : 'off'}>
      <AnimatePresence mode="wait" initial={false}><motion.div key={active} initial={enabled ? { opacity: 0, y: 8 } : false} animate={{ opacity: 1, y: 0 }} exit={enabled ? { opacity: 0 } : undefined} transition={{ duration: enabled ? 0.22 : 0 }}>
        <h3><span className="display">{active + 1}</span>{stage.title}</h3><p>{stage.text}</p>
      </motion.div></AnimatePresence>
    </div>
  </section>;
}
