"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, BookOpen, ChevronDown, Compass,
  Menu, X, Sparkles, Star, Zap, Sun, Moon
} from "lucide-react";

const courses = [
  { number: "01", title: "Ijodiy dizayn", description: "Ğoyalaringizni vizual hikoyaga aylantiring.", tag: "DIZAYN", icon: Compass },
  { number: "02", title: "Zamonaviy texnologiyalar", description: "Kelajak texnologiyalarini bugundan örganişni boşlang.", tag: "TEXNOLOGIYA", icon: Zap },
  { number: "03", title: "Til va madaniyat", description: "Yangi tillar va madaniyatlar — yangi imkoniyatlar.", tag: "TILLAR", icon: BookOpen },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("level-academy-theme");
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("level-academy-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");

  return (
    <main>
      <div className="site-background" aria-hidden="true" />
      <div className="announcement"><Sparkles size={14} /> Yangi avlod bilim olamiga xuş kelibsiz <ArrowRight size={14} /></div>
      <header className="site-header">
        <a className="brand level-brand" href="#top" aria-label="LEVEL Academy boş sahifasi">
          <img className="level-logo-image" src="/images/level-academy-logo.png" alt="LEVEL Academy" />
        </a>
        <nav className="desktop-nav">
          <a href="#about">Akademiya haqida</a>
          <a href="#courses">Kurslar <ChevronDown size={14} /></a>
          <a href="#experience">Bizning ustunligimiz</a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "light" ? "Tungi rejimga ötiş" : "Kunduzgi rejimga ötiş"} title={theme === "light" ? "Tungi rejim" : "Kunduzgi rejim"}>
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button className="header-login" type="button">Kiriş</button>
          <a className="header-cta" href="#join">Röyxatdan ötiş <ArrowRight size={16} /></a>
        </div>
        <button className="mobile-menu" aria-label={mobileOpen ? "Menyuni yopiş" : "Menyuni oçiş"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>{mobileOpen ? <X /> : <Menu />}</button>
        <nav className={`mobile-nav ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen}>
          <a href="#about" onClick={() => setMobileOpen(false)}>Akademiya haqida</a>
          <a href="#courses" onClick={() => setMobileOpen(false)}>Kurslar</a>
          <a href="#experience" onClick={() => setMobileOpen(false)}>Bizning ustunligimiz</a>
          <button className="mobile-theme-toggle" type="button" onClick={toggleTheme}>
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            {theme === "light" ? "Tungi rejim" : "Kunduzgi rejim"}
          </button>
          <button className="mobile-nav-login" type="button" onClick={() => setMobileOpen(false)}>Kiriş</button>
          <a className="mobile-nav-cta" href="#join" onClick={() => setMobileOpen(false)}>Röyxatdan ötiş <ArrowRight size={15} /></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> KELAJAK SARI BIRINÇI QADAM</div>
          <h1 className="hero-title-shine">BILIM SARI<br /><span>YANGI</span> <em>UFQLAR.</em></h1>
          <p className="hero-description">Orzularingiz sari yöl oçadigan bilimlar, ilhomlantiruvçi ustozlar va siz kabi izlanuvçilar bilan birga rivojlaning.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#courses">Kurslarni köriş <ArrowRight size={17} /></a>
            <a className="button-quiet" href="#about"><span className="play-icon">▶</span> Akademiya bilan tanişiş</a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack"><span>あ</span><span>学</span><span>夢</span><b>+</b></div>
            <div><strong>Birgalikda örganamiz</strong><small>Har bir qadam — yangi imkoniyat</small></div>
          </div>
        </div>

        <div className="hero-art" aria-label="Anime-inspired academy illustration area">
          <div className="art-sun" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="floating-note note-top"><Sparkles size={15} /> KATTA ORZU QILING</div>
          <div className="floating-note note-bottom"><span className="note-star">✦</span> HIKOYAINGIZ — ÖZ OSMONINGIZ</div>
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
              alt="LEVEL Academy anime qahramoni"
            />
            <svg className="character-contour-light" viewBox="0 0 580 500" preserveAspectRatio="none" aria-hidden="true">
              <path className="contour-base" d="M 228 82 L 218 68 L 211 91 L 197 78 L 195 105 L 179 93 L 184 119 L 166 112 L 176 139 L 159 136 L 171 158 L 156 163 L 174 180 C 160 198 155 216 160 234 C 148 248 139 264 134 282 L 149 307 L 138 337 L 148 369 L 135 405 L 128 470 Q 129 487 146 490 C 193 495 260 494 310 490 L 376 485 Q 391 480 388 454 L 380 410 L 373 371 L 384 340 L 370 313 C 365 291 355 273 344 257 C 357 242 354 224 345 207 C 341 186 326 173 314 163 L 315 140 L 298 148 L 291 125 L 275 137 L 273 112 L 258 124 L 255 99 L 240 110 Z" />
              <path className="contour-glow" d="M 228 82 L 218 68 L 211 91 L 197 78 L 195 105 L 179 93 L 184 119 L 166 112 L 176 139 L 159 136 L 171 158 L 156 163 L 174 180 C 160 198 155 216 160 234 C 148 248 139 264 134 282 L 149 307 L 138 337 L 148 369 L 135 405 L 128 470 Q 129 487 146 490 C 193 495 260 494 310 490 L 376 485 Q 391 480 388 454 L 380 410 L 373 371 L 384 340 L 370 313 C 365 291 355 273 344 257 C 357 242 354 224 345 207 C 341 186 326 173 314 163 L 315 140 L 298 148 L 291 125 L 275 137 L 273 112 L 258 124 L 255 99 L 240 110 Z" />
              <path className="contour-runner" d="M 228 82 L 218 68 L 211 91 L 197 78 L 195 105 L 179 93 L 184 119 L 166 112 L 176 139 L 159 136 L 171 158 L 156 163 L 174 180 C 160 198 155 216 160 234 C 148 248 139 264 134 282 L 149 307 L 138 337 L 148 369 L 135 405 L 128 470 Q 129 487 146 490 C 193 495 260 494 310 490 L 376 485 Q 391 480 388 454 L 380 410 L 373 371 L 384 340 L 370 313 C 365 291 355 273 344 257 C 357 242 354 224 345 207 C 341 186 326 173 314 163 L 315 140 L 298 148 L 291 125 L 275 137 L 273 112 L 258 124 L 255 99 L 240 110 Z" />
            </svg>
            <div className="cloud cloud-left" /><div className="cloud cloud-right" />
            <div className="art-caption"><span>LEVEL</span><small>OSMON SIZNIKI</small></div>
          </div>
          <div className="art-index">ILLUSTRATION / 001</div>
        </div>
        <a href="#about" className="scroll-cue"><span><ArrowDown size={15} /></span> PASTGA ÖTIB, KAŞF ETING</a>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-kicker">01 / BIZNING FALSAFAMIZ</div>
        <div className="intro-content">
          <h2>Örganiş — bu<br /><span>öz olamingizni</span> yaratiş.</h2>
          <div className="intro-text"><p>Har bir katta hikoya kiçik bir qadamdan boşlanadi. Biz bu yölni ilhom, amaliy bilim va hamjamiyat yordamida osonlaştiramiz.</p><a href="#experience" className="text-link">Akademiya haqida batafsil <ArrowRight size={16} /></a></div>
        </div>
      </section>

      <section className="courses section-wrap" id="courses">
        <div className="section-heading">
          <div><div className="section-kicker">02 / ÖZ YÖLINGIZNI TOPING</div><h2>Qaysi yöl <span>sizni çorlaydi?</span></h2></div>
          <a className="text-link" href="#join">Barça kurslar <ArrowRight size={16} /></a>
        </div>
        <div className="course-grid">
          {courses.map((course) => {
            const Icon = course.icon;
            return <article className="course-card" key={course.number}>
              <div className="course-card-top"><span>{course.number} / YÖNALIŞ</span><span className="course-icon"><Icon size={20} /></span></div>
              <div className="course-card-content"><span className="course-tag">{course.tag}</span><h3>{course.title}</h3><p>{course.description}</p></div>
              <a href="#join" className="course-arrow" aria-label={course.title}><ArrowUpRightIcon /></a>
            </article>;
          })}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-inner section-wrap">
          <div className="section-kicker">03 / LEVEL TAJRIBASI</div>
          <div className="experience-layout"><h2>Faqat dars emas.<br /><span>Yangi tajriba.</span></h2><div className="experience-points"><p><span>✦</span> Amaliy loyihalar orqali örganing</p><p><span>✦</span> Ilhomlantiruvçi muhitda rivojlaning</p><p><span>✦</span> Öz yölingizni yarating</p></div></div>
          <div className="experience-bottom"><span>QIZIQIŞ BILAN ÖRGANING</span><span>KELAJAGINGIZ UÇUN YARATILGAN <Star size={13} /></span></div>
        </div>
      </section>

      <section className="join section-wrap" id="join">
        <div className="join-card"><div className="join-spark">✦</div><div className="section-kicker">04 / SIZNING HIKOYAINGIZ BOŞLANADI</div><h2>Kelajagingizni<br /><em>kaşf eting.</em></h2><p>Kelajak sari navbatdagi qadamingizni bugun qöying.</p><a className="button-primary" href="https://t.me/" target="_blank" rel="noreferrer">Biz bilan boğlaniş <ArrowRight size={17} /></a><span className="join-foot">KELAJAGINGIZ SIZNI KUTMOQDA</span></div>
      </section>

      <footer className="footer"><a className="brand level-brand" href="#top" aria-label="LEVEL Academy boş sahifasi"><img className="level-logo-image footer-level-logo" src="/images/level-academy-logo.png" alt="LEVEL Academy" /></a><span>© 2026 LEVEL ACADEMY</span><a href="#top">YUQORIGA QAYTIŞ ↑</a></footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={18} />;
}
