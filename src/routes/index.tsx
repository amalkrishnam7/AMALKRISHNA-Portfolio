import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import portrait from "@/assets/portrait.jpg";

const GITHUB_URL = "https://github.com/amalkrishnam7";
const LINKEDIN_URL = "https://www.linkedin.com/in/amal-krishnam2003";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

// ---------- Data from résumé ----------
const NAME = "Amal Krishna M";
const TITLE = "AI & Data Science Engineer";
const TAGLINE =
  "IEEE-published researcher building computer vision, NLP, and IoT systems that make machines see, listen, and act.";
const EMAIL = "amalmiui@gmail.com";
const PHONE = "+91 7560936247";
const LOCATION = "Vadakkencherry, Palakkad";

const STATS = [
  { count: 4, suffix: "+", label: "Real-world Projects" },
  { count: 2, suffix: "", label: "IEEE Publications" },
  { count: 88, suffix: "%", label: "Model mAP Achieved" },
  { count: 90, suffix: "+", label: "NSS Volunteer Hours" },
];

const SKILLS: { category: string; items: { name: string; level: number }[] }[] = [
  {
    category: "Programming",
    items: [
      { name: "Python (PyTorch, TensorFlow, scikit-learn)", level: 92 },
      { name: "C", level: 78 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      { name: "Machine Learning", level: 90 },
      { name: "Computer Vision / OpenCV", level: 88 },
      { name: "NLP", level: 82 },
      { name: "YOLOv8", level: 88 },
    ],
  },
  {
    category: "Tools & Version Control",
    items: [
      { name: "Git & GitHub", level: 88 },
      { name: "N8N", level: 75 },
      { name: "Tableau", level: 72 },
    ],
  },
  {
    category: "Engineering & Hardware",
    items: [
      { name: "Raspberry Pi 5", level: 85 },
      { name: "ESP32", level: 78 },
      { name: "Welding & Lathe / Metal Fabrication", level: 80 },
    ],
  },
];

const PROJECTS = [
  {
    title: "AI-Based Coconut Tree Climbing & Harvesting Robot",
    tags: ["YOLOv8", "Raspberry Pi 5", "Computer Vision"],
    desc: "Autonomous agricultural robot for real-time coconut detection and harvesting. Trained a custom YOLOv8 detector on 1,200+ annotated images achieving 88.4% mAP. Integrated computer vision, motor control, ultrasonic sensing, and mobile-app remote operation.",
  },
  {
    title: "Smart Buddy — IoT Companion Robot",
    tags: ["Raspberry Pi 5", "Gemini API", "GPIO"],
    desc: "Interactive toy car that follows humans, avoids obstacles via computer vision, and holds voice conversations using the Gemini API. Powered by L298N motor driver, camera, mic, and speaker.",
  },
  {
    title: "Pollution & Precipitation Analyzer",
    tags: ["Web App", "Prediction", "APIs"],
    desc: "Web-based analyzer with a 24-hour prediction model for environmental pollution and rainfall — forecasts PM2.5, PM10, NO2, SO2, and precipitation for any specified location using live APIs.",
  },
  {
    title: "Stock Price Prediction Model (LSTM)",
    tags: ["LSTM", "NLP", "Live Data"],
    desc: "Live stock-market price prediction system combining NLP with an LSTM model. Predicts 7-day forward prices for multiple companies with 85% accuracy on validation.",
  },
];

const TIMELINE = [
  {
    when: "2026",
    title: "IEEE Paper — AI-Based Coconut Tree Climbing & Harvesting Robot",
    where: "ADSSSC 2026 · International Conference on AI-Driven Solutions for Sustainable Smart Cities",
  },
  {
    when: "2025",
    title: "IEEE Paper — Personal Companion Robot: Smart Buddy",
    where: "ICE2CPT 2025 · IEEE International Conference on Electrical, Electronics and Computer Science with Advance Power Technologies",
  },
  {
    when: "Aug 2025 – Mar 2026",
    title: "AI/ML Portfolio Training Program",
    where: "Jyothi Engineering College (Autonomous)",
  },
  {
    when: "Jun – Jul 2025",
    title: "NLP Intern — ICT Academy",
    where: "Built a live stock-market price-prediction LSTM model",
  },
  {
    when: "2024 & 2025",
    title: "NASA Space Apps Challenge — Participant",
    where: "48-hour residential hackathon on SDGs, climate & environmental factors",
  },
  {
    when: "Jul – Sept 2024",
    title: "Introduction to Machine Learning — NPTEL, IIT Kharagpur",
    where: "8-week certified course · 24.58/25 in assignments",
  },
];

const CERTS = [
  "Introduction to Machine Learning — NPTEL (IIT Kharagpur)",
  "NLP Intern Certification — ICT Academy",
  "AI/ML Portfolio Training — Jyothi Engineering College (Autonomous)",
  "Data Science Foundation — Infosys Springboard",
  "Applied Generative AI — Infosys Springboard",
];

// ---------- Hooks ----------
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function CountUp({ end, suffix = "", duration = 1600 }: { end: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const step = (t: number) => {
              const p = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.round(end * eased));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration]);
  return (
    <span ref={ref} data-count={end} data-suffix={suffix}>
      {val}
      {suffix}
    </span>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setW(level);
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [level]);
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-foreground/90">{name}</span>
        <span className="text-grad font-semibold">
          <CountUp end={level} suffix="%" />
        </span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: `${w}%` }} />
      </div>
    </div>
  );
}

// ---------- Component ----------
function Portfolio() {
  useReveal();
  const [loading, setLoading] = useState(true);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("light", light);
  }, [light]);

  return (
    <div className="min-h-screen text-foreground">
      {/* Preloader */}
      <div
        aria-hidden
        className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-700 ${
          loading ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="text-2xl font-bold name-grad">AK</div>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-lg bg-background/60 border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-extrabold tracking-tight text-lg">
            <span className="text-grad">Amal</span>.
          </a>
          <div className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition">About</a>
            <a href="#skills" className="hover:text-foreground transition">Skills</a>
            <a href="#journey" className="hover:text-foreground transition">Journey</a>
            <a href="#projects" className="hover:text-foreground transition">Projects</a>
            <a href="#education" className="hover:text-foreground transition">Education</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
          </div>
          <button
            onClick={() => setLight((v) => !v)}
            aria-label="Toggle theme"
            className="h-10 w-10 grid place-items-center rounded-full border border-border hover:border-accent transition"
          >
            {light ? "🌙" : "☀️"}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <header id="top" className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl bg-grad"
        />
        <div
          aria-hidden
          className="absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full opacity-20 blur-3xl bg-grad"
        />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center relative">
          <div>
            <span className="rise rise-1 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-medium text-foreground/90">
              <span className="h-2 w-2 rounded-full bg-grad glow-anim" />
              Available for opportunities · {LOCATION}
            </span>
            <h1 className="rise rise-2 mt-6 text-5xl md:text-7xl font-black leading-[1.02] tracking-tight">
              <span className="name-grad">{NAME}</span>
            </h1>
            <p className="rise rise-3 mt-4 text-xl md:text-2xl font-semibold text-foreground/90">
              {TITLE}
            </p>
            <p className="rise rise-4 mt-4 max-w-xl text-muted-foreground text-lg leading-relaxed">
              {TAGLINE}
            </p>
            <div className="rise rise-5 mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="shine-btn inline-flex items-center gap-2 rounded-full bg-grad px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-accent/25 hover:shadow-accent/40 transition"
              >
                View Projects →
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:border-accent hover:text-accent transition"
              >
                Get in Touch
              </a>
            </div>
            <div className="rise rise-6 mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 hover:border-accent hover:text-foreground transition"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 hover:border-accent hover:text-foreground transition"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
            <div className="rise rise-6 mt-10 flex flex-wrap gap-3">
              <span className="chip-float rounded-2xl border border-border bg-card px-4 py-3 text-sm">
                <span className="text-grad font-bold">IEEE</span> Published ×2
              </span>
              <span className="chip-float d1 rounded-2xl border border-border bg-card px-4 py-3 text-sm">
                <span className="text-grad font-bold">88.4%</span> mAP · YOLOv8
              </span>
              <span className="chip-float d2 rounded-2xl border border-border bg-card px-4 py-3 text-sm">
                <span className="text-grad font-bold">Graduate</span> AI & Data Science
              </span>
            </div>
          </div>

          <div className="relative mx-auto md:ml-auto">
            <div
              aria-hidden
              className="absolute inset-0 -m-8 rounded-full bg-grad opacity-40 blur-3xl glow-anim"
            />
            <div className="portrait-float relative rounded-[2rem] p-1 bg-grad shadow-2xl">
              <img
                src={portrait}
                alt={`Portrait of ${NAME}, AI and Data Science engineer`}
                className="rounded-[1.85rem] w-72 h-80 md:w-80 md:h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Stats strip */}
      <section className="px-6 py-10 border-y border-border bg-card/40">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="reveal text-center">
              <div className="text-4xl md:text-5xl font-black text-grad">
                <CountUp end={s.count} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24">
        <div className="max-w-4xl mx-auto reveal">
          <p className="text-sm uppercase tracking-[0.3em] text-grad font-semibold">About</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
            Engineering intelligence into the physical world.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            I'm a graduate in Artificial Intelligence & Data Science from Jyothi
            Engineering College, Kerala. My work sits at the intersection of computer vision,
            deep learning, and embedded systems — from a coconut-harvesting robot running YOLOv8
            on a Raspberry Pi to LSTM models predicting live market prices. Two of my projects
            have been accepted as IEEE publications.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Alongside the code I hold hands-on skills in welding, lathe operation, and metal
            fabrication — so I can design, build, and program a system end-to-end.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 py-24 bg-card/30 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="reveal max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-grad font-semibold">Skills</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
              The toolkit.
            </h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {SKILLS.map((cat) => (
              <div
                key={cat.category}
                className="reveal rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="text-xl font-bold mb-6">{cat.category}</h3>
                {cat.items.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section id="journey" className="px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-grad font-semibold">Journey</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
              Publications & milestones.
            </h2>
          </div>
          <div className="relative mt-14 pl-8 border-l-2 border-border">
            {TIMELINE.map((t) => (
              <div key={t.title} className="reveal relative mb-10">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full bg-grad ring-4 ring-background" />
                <div className="text-sm text-grad font-semibold">{t.when}</div>
                <div className="mt-1 text-xl font-bold">{t.title}</div>
                <div className="text-muted-foreground">{t.where}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-24 bg-card/30 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="reveal max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-grad font-semibold">Projects</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
              Selected work.
            </h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {PROJECTS.map((p) => (
              <article
                key={p.title}
                className="reveal group relative rounded-2xl border border-border bg-card p-7 hover:border-accent/60 transition"
              >
                <div
                  aria-hidden
                  className="absolute top-0 left-0 h-1 w-full rounded-t-2xl bg-grad opacity-0 group-hover:opacity-100 transition"
                />
                <h3 className="text-2xl font-bold leading-tight">{p.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-foreground/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-muted-foreground leading-relaxed">{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="px-6 py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-grad font-semibold">Education</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
              Academic path.
            </h2>
            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <div className="text-sm text-grad font-semibold">Aug 2022 – May 2026</div>
              <div className="mt-1 text-xl font-bold">Bachelor of Technology</div>
              <div className="text-muted-foreground">
                Jyothi Engineering College, Kerala
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Artificial Intelligence & Data Science · CGPA 6.81 / 10
              </div>
            </div>
          </div>
          <div className="reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-grad font-semibold">
              Certifications
            </p>
            <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
              Credentials.
            </h2>
            <ul className="mt-8 space-y-3">
              {CERTS.map((c) => (
                <li
                  key={c}
                  className="rounded-xl border border-border bg-card px-4 py-3 text-sm flex gap-3"
                >
                  <span className="text-grad font-bold">✦</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-28 bg-card/30 border-t border-border">
        <div className="max-w-3xl mx-auto text-center reveal">
          <p className="text-sm uppercase tracking-[0.3em] text-grad font-semibold">Contact</p>
          <h2 className="mt-3 text-4xl md:text-6xl font-black tracking-tight">
            Let's <span className="name-grad">build</span> something.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Open to AI/ML roles, research collaborations, and hardware-AI projects.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="shine-btn mt-10 inline-flex items-center gap-2 rounded-full bg-grad px-8 py-4 text-base font-semibold text-background shadow-xl shadow-accent/25 hover:shadow-accent/40 transition"
          >
            {EMAIL} →
          </a>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:text-foreground">
              {PHONE}
            </a>
            <span>·</span>
            <span>{LOCATION}</span>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-accent hover:text-foreground transition"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-accent hover:text-foreground transition"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div>© {new Date().getFullYear()} {NAME}. Crafted with care.</div>
          <div>Built with TanStack Start · React · Tailwind</div>
        </div>
      </footer>
    </div>
  );
}
