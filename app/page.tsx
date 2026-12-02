"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, BookOpen, ChevronDown, Compass,
  Menu, X, Sparkles, Star, Zap
} from "lucide-react";

const courses = [
  { number: "01", title: "Creative Design", description: "G‘oyalarni vizual hikoyaga aylantir.", tag: "DESIGN", icon: Compass },
  { number: "02", title: "Modern Technology", description: "Kelajakni bugundan qurishni boshlang.", tag: "TECH", icon: Zap },
  { number: "03", title: "Language & Culture", description: "Yangi tillar, yangi imkoniyatlar.", tag: "LANGUAGE", icon: BookOpen },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main>
      <div className="announcement"><Sparkles size={14} /> Yangi avlod bilim olamiga xush kelibsiz <ArrowRight size={14} /></div>
      <header className="site-header">
        <a className="brand level-brand" href="#top" aria-label="LEVEL Academy home">
          <span className="brand-emblem" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 4H12V24H28V29H5V4Z" />
              <path d="M20 4H27V22H22V9H20V4Z" />
            </svg>
          </span>
          <span className="brand-wordmark">
            <span className="brand-level">LE<span className="brand-v">V</span>EL</span>
            <span className="brand-academy">ACADEMY</span>
          </span>
        </a>
        <nav className="desktop-nav">
          <a href="#about">Academy haqida</a>
          <a href="#courses">Kurslar <ChevronDown size={14} /></a>
          <a href="#experience">Bizning farqimiz</a>
        </nav>
        <a className="header-cta" href="#join">Ro‘yxatdan o‘tish <ArrowRight size={16} /></a>
        <button className="mobile-menu" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>{mobileOpen ? <X /> : <Menu />}</button>
        <nav className={`mobile-nav ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen}>
          <a href="#about" onClick={() => setMobileOpen(false)}>Academy haqida</a>
          <a href="#courses" onClick={() => setMobileOpen(false)}>Kurslar</a>
          <a href="#experience" onClick={() => setMobileOpen(false)}>Bizning farqimiz</a>
          <a className="mobile-nav-cta" href="#join" onClick={() => setMobileOpen(false)}>Ro‘yxatdan o‘tish <ArrowRight size={15} /></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Bilim sari<br /><span>yangi</span> <em>ufqlar.</em></h1>
          <p className="hero-description">Orzularingga yo‘l ochadigan bilimlar, ilhom beradigan ustozlar va o‘zingga o‘xshagan izlanuchilar bilan birga o‘s.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#courses">Kurslarni kashf et <ArrowRight size={17} /></a>
            <a className="button-quiet" href="#about"><span className="play-icon">▶</span> Academy bilan tanish</a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack"><span>あ</span><span>学</span><span>夢</span><b>+</b></div>
            <div><strong>Birga o‘rganamiz</strong><small>Har bir qadam — yangi imkoniyat</small></div>
          </div>
        </div>

        <div className="hero-art" aria-label="Anime-inspired academy illustration area">
          <div className="art-sun" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="floating-note note-top"><Sparkles size={15} /> DREAM BIG</div>
          <div className="floating-note note-bottom"><span className="note-star">✦</span> YOUR STORY, YOUR SKY</div>
          <div className="art-stage">
            <div className="stage-halo" />
            <div className="academy-building">
              <div className="building-roof" /><div className="building-top"><span /><span /><span /></div>
              <div className="building-body"><i /><i /><i /><i /><i /></div>
              <div className="building-door" />
            </div>
            <img
              className="hero-anime-image"
              src="/images/hero-anime.png"
              alt="Aozora Academy anime character"
            />
            <div className="cloud cloud-left" /><div className="cloud cloud-right" />
            <div className="art-caption"><span>AOZORA</span><small>THE SKY IS YOURS</small></div>
          </div>
          <div className="art-index">ILLUSTRATION / 001</div>
        </div>
        <a href="#about" className="scroll-cue"><span><ArrowDown size={15} /></span> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-kicker">01 / OUR PHILOSOPHY</div>
        <div className="intro-content">
          <h2>O‘rganish — bu<br /><span>o‘z olamingni</span> yaratish.</h2>
          <div className="intro-text"><p>Har bir katta hikoya kichik bir qadamdan boshlanadi. Biz o‘sha qadamni ilhom, amaliy bilim va hamjamiyat bilan yengilroq qilamiz.</p><a href="#experience" className="text-link">Biz haqimizda ko‘proq <ArrowRight size={16} /></a></div>
        </div>
      </section>

      <section className="courses section-wrap" id="courses">
        <div className="section-heading">
          <div><div className="section-kicker">02 / FIND YOUR PATH</div><h2>Qaysi yo‘l <span>seni chorlaydi?</span></h2></div>
          <a className="text-link" href="#join">Barcha kurslar <ArrowRight size={16} /></a>
        </div>
        <div className="course-grid">
          {courses.map((course) => {
            const Icon = course.icon;
            return <article className="course-card" key={course.number}>
              <div className="course-card-top"><span>{course.number} / PATH</span><span className="course-icon"><Icon size={20} /></span></div>
              <div className="course-card-content"><span className="course-tag">{course.tag}</span><h3>{course.title}</h3><p>{course.description}</p></div>
              <a href="#join" className="course-arrow" aria-label={course.title}><ArrowUpRightIcon /></a>
            </article>;
          })}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-inner section-wrap">
          <div className="section-kicker">03 / THE AOZORA EXPERIENCE</div>
          <div className="experience-layout"><h2>Faqat dars emas.<br /><span>Yangi tajriba.</span></h2><div className="experience-points"><p><span>✦</span> Amaliy loyihalar orqali o‘rgan</p><p><span>✦</span> Ilhomlantiruvchi muhitda rivojlan</p><p><span>✦</span> O‘z yo‘lingni o‘zing yarat</p></div></div>
          <div className="experience-bottom"><span>LEARN WITH WONDER</span><span>MADE FOR YOUR NEXT CHAPTER <Star size={13} /></span></div>
        </div>
      </section>

      <section className="join section-wrap" id="join">
        <div className="join-card"><div className="join-spark">✦</div><div className="section-kicker">04 / YOUR STORY BEGINS</div><h2>Osmoningni<br /><em>kashf et.</em></h2><p>Keyingi katta qadamingni bugun boshlagin.</p><a className="button-primary" href="https://t.me/" target="_blank" rel="noreferrer">Biz bilan bog‘lan <ArrowRight size={17} /></a><span className="join-foot">YOUR FUTURE IS OPEN</span></div>
      </section>

      <footer className="footer"><a className="brand level-brand" href="#top" aria-label="LEVEL Academy home"><span className="brand-emblem" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M5 4H12V24H28V29H5V4Z" /><path d="M20 4H27V22H22V9H20V4Z" /></svg></span><span className="brand-wordmark"><span className="brand-level">LE<span className="brand-v">V</span>EL</span><span className="brand-academy">ACADEMY</span></span></a><span>© 2026 LEVEL ACADEMY</span><a href="#top">BACK TO SKY ↑</a></footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={18} />;
}
