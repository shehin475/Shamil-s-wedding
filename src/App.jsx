import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import botanicalBackground from '../assets/wedding-botanical-background.png';
import backgroundMusic from '../assets/background-music.m4a';
import photo1 from '../photos/1.webp';
import photo2 from '../photos/2.webp';
import photo3 from '../photos/3.webp';
import photo4 from '../photos/4.webp';
import photo5 from '../photos/5.webp';

const photos = [
  [photo1, 'Together, a beautiful beginning'],
  [photo2, 'A portrait of the groom'],
  [photo3, 'A portrait of the bride'],
  [photo4, 'With the people who make every moment special'],
  [photo5, 'A moment to remember'],
];

function Intro({ onEnter }) {
  const reduce = useReducedMotion();
  return <motion.section className="intro" aria-label="Wedding invitation opening" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.025 }} transition={{ duration: .9 }}>
    <img className="intro-photo" src={botanicalBackground} alt="" aria-hidden="true" />
    <div className="intro-shade" aria-hidden="true" />
    <div className="ambient-gradient" aria-hidden="true"><i/><i/><i/></div>
    <div className="floating-leaves" aria-hidden="true">
      {Array.from({length:24},(_,i)=><i key={`leaf-${i}`} style={{'--x':`${(i*41+7)%100}%`,'--delay':`${(i%12)*-1.45}s`,'--duration':`${13+(i%8)*2.2}s`,'--size':`${10+(i%4)*4}px`,'--sway':`${(i%2?1:-1)*(24+(i%5)*11)}px`}} />)}
    </div>
    <div className="floating-particles" aria-hidden="true">
      {Array.from({length:34},(_,i)=><i key={`spark-${i}`} style={{'--x':`${(i*29+13)%100}%`,'--y':`${(i*47+9)%100}%`,'--delay':`${(i%13)*-.7}s`,'--duration':`${3.5+(i%6)*1.1}s`,'--size':`${2+(i%3)}px`}} />)}
    </div>
    <motion.div className="intro-content" initial={reduce?false:{y:24,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:1.1,ease:[.22,1,.36,1]}}>
      <p className="kicker">A celebration of love</p>
      <div className="ornament"><span />✦<span /></div>
      <p className="intro-blessing">Together with our families</p>
      <h1 className="intro-names">
        <motion.span className="groom" initial={{opacity:1,x:0}} animate={{opacity:1,x:0}} transition={{duration:.8}}>{'Mohammad Shamil'.split('').map((c,i)=><motion.span className="letter" key={i} initial={false} animate={{opacity:1,y:0}} transition={{delay:reduce?0:.35+i*.035,duration:.42}}>{c===' '?'\u00a0':c}</motion.span>)}</motion.span>
        <motion.span className="amp" initial={{opacity:1,scale:1}} animate={{opacity:1,scale:1}}>&amp;</motion.span>
        <motion.span className="bride" initial={{opacity:1,x:0}} animate={{opacity:1,x:0}}>{'Nesli Sherin'.split('').map((c,i)=><motion.span className="letter" key={i} initial={false} animate={{opacity:1,y:0}} transition={{delay:reduce?0:1.05+i*.045,duration:.48}}>{c===' '?'\u00a0':c}</motion.span>)}</motion.span>
      </h1>
      <motion.div className="family" initial={{opacity:1,y:0}} animate={{opacity:1,y:0}} transition={{delay:2.5}}><span>Son of Ashraf K</span><i /> <span>Daughter of Siddique</span></motion.div>
      <motion.p className="invite-line" initial={{opacity:1}} animate={{opacity:1}} transition={{delay:2.8}}>A new chapter begins — we would love you to be part of it.</motion.p>
      <motion.button className="discover" onClick={onEnter} whileHover={{y:-3,scale:1.02}} whileTap={{scale:.98}}>Discover our invitation <span>↗</span></motion.button>
    </motion.div>
    <button className="skip" onClick={onEnter}>Skip intro</button>
  </motion.section>;
}

function SectionHeading({eyebrow,title,children}) { return <motion.header className="section-head" initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.75}}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><div className="rule" />{children&&<p>{children}</p>}</motion.header>; }


function Gallery({ onOpen }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [dragging, setDragging] = useState(false);
  const count = photos.length;

  const go = (step) => setActive(current => (current + step + count) % count);
  const select = (index) => setActive((index + count) % count);

  useEffect(() => {
    if (!playing || pausedByUser || dragging || count < 2) return;
    const timer = window.setInterval(() => {
      setActive(current => (current + 1) % count);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [playing, pausedByUser, dragging, count]);

  const visibleCards = Array.from({ length: Math.min(4, count) }, (_, depth) => {
    const index = (active + depth) % count;
    return { index, depth, photo: photos[index] };
  }).reverse();

  return <div className="moments-gallery">
    <div className="moments-deck-layout">
      <div className="moments-deck" onPointerDown={() => setDragging(true)} onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)}>
        {visibleCards.map(({ index, depth, photo }) => {
          const isTop = depth === 0;
          const offset = depth;
          return <motion.button
            key={photo[0]}
            type="button"
            className={`moments-card ${isTop ? 'is-top' : 'is-stacked'}`}
            style={{ zIndex: 20 - depth }}
            animate={{
              x: offset * 13,
              y: offset * 13,
              rotate: offset === 0 ? 0 : (offset % 2 ? 3 : -3) * (offset > 1 ? 1.2 : 1),
              scale: 1 - offset * .045,
              opacity: 1 - offset * .13
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 28, mass: .8 }}
            drag={isTop ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={.72}
            onDragEnd={(_, info) => {
              setDragging(false);
              if (info.offset.x < -65 || info.velocity.x < -450) go(1);
              else if (info.offset.x > 65 || info.velocity.x > 450) go(-1);
            }}
            onClick={() => {
              if (isTop) onOpen(index);
              else select(index);
            }}
            aria-label={isTop ? `Open ${photo[1]}` : `Bring ${photo[1]} to front`}
            whileTap={isTop ? { scale: .98, cursor: 'grabbing' } : {}}
          >
            <img src={photo[0]} alt={photo[1]} draggable="false" loading={depth > 1 ? 'lazy' : 'eager'} />
            <span className="moments-card-number">{String(index + 1).padStart(2, '0')}</span>
          </motion.button>;
        })}
        <div className="moments-deck-shadow" aria-hidden="true" />
      </div>

      <aside className="moments-record">
        <p className="eyebrow">Now remembering</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={photos[active][0]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: .28 }}
          >
            <span className="moments-record-index">{String(active + 1).padStart(2, '0')}</span>
            <h3>{photos[active][1]}</h3>
          </motion.div>
        </AnimatePresence>
        <div className="moments-record-nav">
          <button onClick={() => go(-1)} aria-label="Previous photograph">←</button>
          <span>{String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
          <button onClick={() => go(1)} aria-label="Next photograph">→</button>
        </div>
        <button className="moments-playback-button" onClick={() => { setPlaying(value => !value); setPausedByUser(value => !value); }} aria-pressed={playing && !pausedByUser}>
          {playing && !pausedByUser ? 'Ⅱ Pause autoplay' : '▶ Play autoplay'}
        </button>
      </aside>
    </div>

    <div className="moments-index" aria-label="Choose a photograph">
      {photos.map(([src, label], index) => <button
        key={src}
        className={index === active ? 'active' : ''}
        onClick={() => select(index)}
        aria-label={`Show photograph ${index + 1}: ${label}`}
        aria-current={index === active ? 'true' : undefined}
      >
        <span>{String(index + 1).padStart(2, '0')}</span>
        <img src={src} alt="" loading="lazy" />
      </button>)}
    </div>
    <p className="moments-hint">Swipe the top photograph, choose an index, or let the memories unfold.</p>
  </div>;
}

export default function App(){
  const [intro,setIntro]=useState(true); const [music,setMusic]=useState(false); const [lightbox,setLightbox]=useState(null); const audio=useRef(null); const reduce=useReducedMotion();
  useEffect(()=>{const onKey=e=>{if(e.key==='Escape')setLightbox(null);};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);},[]);
  useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty('--scroll',`${max>0?(window.scrollY/max)*100:0}%`);};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};},[]);
  const enter=async()=>{setIntro(false);try{await audio.current?.play();setMusic(true);}catch{setMusic(false);}};
  const toggleMusic=async()=>{if(!audio.current)return;if(audio.current.paused){try{await audio.current.play();setMusic(true);}catch{setMusic(false);}}else{audio.current.pause();setMusic(false);}};
  return <>
    <audio ref={audio} loop preload="none"><source src={backgroundMusic} type="audio/mp4"/></audio>
    <div className="reading-progress" />
    <AnimatePresence>{intro&&<Intro key="intro" onEnter={enter}/>}</AnimatePresence>
    <button className="music-toggle" onClick={toggleMusic} aria-pressed={music}><span>{music?'Ⅱ':'♫'}</span>{music?'Music on':'Music off'}</button>
    <main>
      <div className="main-ambient" aria-hidden="true">
        {Array.from({length:96},(_,i)=><i key={`main-particle-${i}`} style={{'--x':`${(i*37+11)%100}%`,'--y':`${(i*61+7)%100}%`,'--delay':`${(i%17)*-.65}s`,'--duration':`${5+(i%7)*1.8}s`,'--size':`${2+(i%3)}px`}} />)}
        {Array.from({length:24},(_,i)=><b key={`main-leaf-${i}`} style={{'--x':`${(i*53+5)%100}%`,'--delay':`${(i%8)*-1.8}s`,'--duration':`${18+(i%5)*3}s`,'--size':`${8+(i%3)*3}px`}} />)}
      </div>
      <section className="hero">
        <div className="hero-frame" />
        <p className="eyebrow">Together with our families</p>
        <h1>Mohammad Shamil <em>&amp;</em> <span>Nesli Sherin</span></h1>
        <div className="parent-row"><span>Son of Ashraf K</span><i/> <span>Daughter of Siddique</span></div>
        <p className="hero-date">[Wedding date to be announced] <b>·</b> Pappinisseri, Kannur</p>
        <a className="scroll-link" href="#celebration">Scroll to explore <span>↓</span></a>
      </section>
      <section className="section" id="celebration"><SectionHeading eyebrow="The celebration" title="A day to remember">We look forward to celebrating this special occasion with our family and friends.</SectionHeading>
        <div className="details-grid"><motion.article className="detail-card" whileHover={{y:-7}}><span>✦</span><h3>The wedding</h3><p>Date and time will be announced</p></motion.article><motion.article className="detail-card" whileHover={{y:-7}}><span>⌖</span><h3>The venue</h3><p>Pappinisseri, Kerala</p></motion.article></div>
      </section>
      <section className="section gallery-section" id="gallery"><SectionHeading eyebrow="A few favourite frames" title="Our moments">Little memories that make this journey ours.</SectionHeading><Gallery onOpen={i=>setLightbox(i)}/></section>
      <section className="section"><SectionHeading eyebrow="Stay connected" title="Wedding details">Additional function timings, venue directions and RSVP details can be added here once confirmed.</SectionHeading><div className="details-grid"><article className="detail-card"><span>⌖</span><h3>Location</h3><p>Pappinisseri, Kannur, Kerala</p></article><article className="detail-card"><span>♡</span><h3>With love</h3><p>From both families</p></article></div></section>
      <footer><p className="eyebrow">With love from both families</p><p>Mohammad Shamil &amp; Nesli Sherin</p><small>Made with love · Shehinshai</small></footer>
    </main>
    <AnimatePresence>{lightbox!==null&&<motion.div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setLightbox(null)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><motion.img src={photos[lightbox][0]} alt={photos[lightbox][1]} onClick={e=>e.stopPropagation()} initial={{scale:.94}} animate={{scale:1}}/><button onClick={()=>setLightbox(null)}>Close ✕</button><button className="light-prev" onClick={e=>{e.stopPropagation();setLightbox((lightbox+photos.length-1)%photos.length)}}>‹</button><button className="light-next" onClick={e=>{e.stopPropagation();setLightbox((lightbox+1)%photos.length)}}>›</button></motion.div>}</AnimatePresence>
  </>;
}
