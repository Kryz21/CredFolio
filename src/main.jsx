import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  Copy,
  FileText,
  Globe2,
  GraduationCap,
  Home,
  Layers3,
  LayoutDashboard,
  Link2,
  LogOut,
  Mail,
  Menu,
  MoonStar,
  Plus,
  Printer,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  User,
  WandSparkles,
  Workflow,
  X,
} from 'lucide-react';
import './style.css';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const AuthContext = createContext(null);

const demoProfile = {
  username: 'tanish',
  full_name: 'Tanish Singh Bisht',
  class_grade: 'Class XII',
  school_name: 'Tagore International School, Vasant Vihar',
  board: 'CBSE',
  city: 'New Delhi',
  country: 'India',
  email: 'student@example.com',
  github: 'https://github.com/Kryz21',
  linkedin: '',
  short_bio:
    'CBSE Class XII PCM + CS student interested in technology, leadership, research programs, and building polished applications for meaningful opportunities.',
  target_opportunities: ['Internship', 'Olympiad', 'Research program', 'Tech competition'],
  is_portfolio_public: true,
};

const demoAchievements = [
  {
    id: 'a1',
    title: 'Indian Science Olympiad - School Rank 2',
    category: 'Olympiads',
    organization: 'Indian Science Olympiad',
    level: 'School',
    description: 'Secured School Rank 2 and demonstrated strong problem-solving skills in science.',
    proof_status: 'Proof pending',
  },
  {
    id: 'a2',
    title: 'PR & Outreach Head - Project Amaanat',
    category: 'Leadership',
    organization: 'Project Amaanat',
    level: 'School',
    description: 'Led outreach communication and supported campaigns for a student-led NGO initiative.',
    proof_status: 'Drive link added',
  },
  {
    id: 'a3',
    title: 'Cyber Security Week Project',
    category: 'Coding/Tech',
    organization: 'School Project',
    level: 'School',
    description: 'Contributed to a phishing simulator built for awareness during Cyber Security Week.',
    proof_status: 'Proof pending',
  },
];

const demoProjects = [
  {
    id: 'p1',
    title: 'NovaLearn AI',
    type: 'App',
    tools: ['React', 'Supabase', 'Gemini'],
    description: 'A learning platform prototype with authentication and AI-assisted study support.',
    role: 'Frontend Developer',
    problem_solved: 'Helped students organize study support in a cleaner interface.',
    outcome: 'Built and hosted an MVP.',
    resume_bullet:
      'Built a React + Supabase learning platform MVP with authentication and AI-assisted study support.',
  },
];

const demoSkills = ['Python', 'HTML/CSS', 'React', 'Supabase', 'Public speaking', 'AI tools'];

function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
      setLoading(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_evt, session) => {
      setUser(session?.user || null);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      configured: !!supabase,
      signOut: () => supabase?.auth.signOut(),
      signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
      signUp: async (email, password, full_name) => {
        const result = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name } },
        });

        if (result.data.user) {
          await supabase.from('profiles').upsert({
            id: result.data.user.id,
            email,
            full_name,
            username: email.split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, ''),
          });
          await supabase.from('user_settings').upsert({ user_id: result.data.user.id });
        }
        return result;
      },
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
  return useContext(AuthContext);
}

function Button({ children, className = '', variant = 'primary', ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300',
        variant === 'primary' &&
          'bg-emeraldx text-ink shadow-[0_12px_45px_rgba(19,231,164,.32)] hover:-translate-y-0.5 hover:shadow-[0_20px_65px_rgba(19,231,164,.4)]',
        variant === 'secondary' &&
          'border border-white/10 bg-white/[.07] text-white hover:-translate-y-0.5 hover:bg-white/[.12]',
        variant === 'ghost' && 'text-white/70 hover:bg-white/[.07] hover:text-white',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function GlowCard({ children, className = '' }) {
  return <div className={cn('glow-card rounded-[1.75rem] p-5', className)}>{children}</div>;
}

function SectionTitle({ eyebrow, title, copy, align = 'left' }) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && (
        <p className="text-sm font-black uppercase tracking-[.26em] text-emeraldx/90">{eyebrow}</p>
      )}
      <h2 className="mt-4 text-4xl font-black tracking-[-.06em] md:text-6xl">{title}</h2>
      {copy && <p className="mt-5 text-lg leading-8 text-white/60">{copy}</p>}
    </div>
  );
}

function MetricPill({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3 backdrop-blur-sm">
      <p className="text-xs uppercase tracking-[.22em] text-white/45">{label}</p>
      <p className="mt-1 text-2xl font-black text-white">{value}</p>
    </div>
  );
}

const inputClass =
  'w-full rounded-2xl border border-white/10 bg-white/[.05] px-4 py-3 text-sm text-white outline-none transition focus:border-emeraldx/55 focus:bg-white/[.075]';

function AppShellBg() {
  return (
    <>
      <div className="fixed inset-0 bg-grid bg-[size:48px_48px] opacity-[0.08]" />
      <div className="pointer-events-none fixed left-[-8rem] top-[-8rem] h-72 w-72 rounded-full bg-emeraldx/15 blur-3xl" />
      <div className="pointer-events-none fixed right-[-10rem] top-24 h-80 w-80 rounded-full bg-[#5be9ba]/10 blur-3xl" />
      <div className="pointer-events-none fixed bottom-[-8rem] left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
    </>
  );
}

function Dock({ items }) {
  const mouseX = useMotionValue(Infinity);
  return (
    <div className="dock no-print" onMouseMove={(e) => mouseX.set(e.pageX)} onMouseLeave={() => mouseX.set(Infinity)}>
      {items.map((item) => (
        <DockItem key={item.label} mouseX={mouseX} item={item} />
      ))}
    </div>
  );
}

function DockItem({ mouseX, item }) {
  const ref = useRef(null);
  const mouseDistance = useTransform(mouseX, (value) => {
    const rect = ref.current?.getBoundingClientRect() || { x: 0 };
    return value - rect.x - 28;
  });
  const size = useSpring(useTransform(mouseDistance, [-180, 0, 180], [54, 78, 54]), {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const [open, setOpen] = useState(false);

  return (
    <motion.button
      ref={ref}
      style={{ width: size, height: size }}
      className="dock-item"
      onClick={item.onClick}
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
      whileTap={{ scale: 0.96 }}
    >
      {item.icon}
      <AnimatePresence>
        {open && (
          <motion.span
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: -10 }}
            exit={{ opacity: 0, y: 0 }}
            className="dock-label"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function LandingMenu() {
  const [open, setOpen] = useState(false);
  const nav = [
    { label: 'Home', id: 'top' },
    { label: 'Features', id: 'features' },
    { label: 'Templates', id: 'templates' },
    { label: 'Use Cases', id: 'use-cases' },
    { label: 'Start', path: '/auth' },
  ];

  const scrollToSection = (id) => {
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full px-4 py-4 md:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/25 px-4 py-3 backdrop-blur-xl">
          <Link to="/" className="text-lg font-black tracking-[-.06em] text-white md:text-xl">
            CredFolio<span className="text-emeraldx">.</span>
          </Link>
          <div className="hidden items-center gap-2 md:flex">
            <a href="#features" className="rounded-full px-4 py-2 text-sm text-white/60 transition hover:bg-white/[.06] hover:text-white">
              Features
            </a>
            <a href="#templates" className="rounded-full px-4 py-2 text-sm text-white/60 transition hover:bg-white/[.06] hover:text-white">
              Templates
            </a>
            <Link to="/auth">
              <Button>Start building</Button>
            </Link>
          </div>
          <button
            className="menuButton md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            type="button"
          >
            <Menu size={18} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setOpen(false)} />
            <div className="absolute inset-y-0 right-0 flex w-full max-w-md overflow-hidden">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                className="relative ml-auto flex h-full w-full flex-col bg-[#effff6] text-ink"
              >
                <div className="absolute inset-y-0 right-full flex">
                  <div className="h-full w-5 bg-[#a5ffd9]/70" />
                  <div className="h-full w-3 bg-[#66f3bc]/50" />
                </div>
                <div className="flex items-center justify-between px-6 py-6">
                  <p className="text-lg font-black tracking-[-.04em]">CredFolio</p>
                  <button className="menuButton !bg-black !text-white" onClick={() => setOpen(false)} type="button">
                    <X size={18} />
                  </button>
                </div>
                <nav className="grid gap-2 px-6 pt-8">
                  {nav.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ x: 40, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      {item.path ? (
                        <Link
                          to={item.path}
                          onClick={() => setOpen(false)}
                          className="group flex items-center justify-between rounded-3xl border border-black/8 bg-black/[.035] px-5 py-4 text-3xl font-black uppercase tracking-[-.05em] transition hover:bg-black/[.08]"
                        >
                          {item.label}
                          <ArrowRight className="transition group-hover:translate-x-1" />
                        </Link>
                      ) : (
                        <button
                          onClick={() => scrollToSection(item.id)}
                          className="group flex w-full items-center justify-between rounded-3xl border border-black/8 bg-black/[.035] px-5 py-4 text-left text-3xl font-black uppercase tracking-[-.05em] transition hover:bg-black/[.08]"
                          type="button"
                        >
                          {item.label}
                          <ArrowRight className="transition group-hover:translate-x-1" />
                        </button>
                      )}
                    </motion.div>
                  ))}
                </nav>
                <div className="mt-auto grid gap-3 px-6 pb-8">
                  <div className="rounded-3xl bg-black px-5 py-5 text-white shadow-[0_25px_55px_rgba(0,0,0,.18)]">
                    <p className="text-xs uppercase tracking-[.24em] text-white/55">Student note</p>
                    <p className="mt-3 text-lg font-semibold">
                      Build a resume, a public portfolio, and an achievement system that actually feels premium.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function FloatingMiniCard({ title, subtitle, className = '' }) {
  return (
    <motion.div
      className={cn('floating-card rounded-[1.5rem] px-4 py-4 text-white shadow-glow-sm', className)}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <p className="text-xs uppercase tracking-[.2em] text-white/45">{subtitle}</p>
      <p className="mt-2 text-base font-bold">{title}</p>
    </motion.div>
  );
}

function HeroMockup() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yFront = useTransform(scrollYProgress, [0, 1], [30, -70]);
  const yBack = useTransform(scrollYProgress, [0, 1], [100, -40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [10, -3]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[40rem] lg:mr-0">
      <motion.div
        style={{ y: yBack, rotateX: rotate }}
        className="absolute left-6 top-14 hidden w-[72%] rounded-[2rem] border border-white/8 bg-white/[.045] p-5 shadow-[0_30px_90px_rgba(0,0,0,.42)] backdrop-blur-2xl md:block"
      >
        <div className="flex items-center justify-between text-xs text-white/50">
          <span>Achievement Vault</span>
          <span>12 records</span>
        </div>
        <div className="mt-4 space-y-3">
          {['Olympiad rank added', 'Leadership proof updated', 'Certificate review pending'].map((text) => (
            <div key={text} className="rounded-2xl border border-white/8 bg-black/20 px-4 py-3">
              <p className="text-sm font-medium text-white/80">{text}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        style={{ y: yFront }}
        className="relative z-10 rounded-[2.4rem] border border-white/10 bg-white/[.06] p-5 shadow-[0_35px_110px_rgba(0,0,0,.48)] backdrop-blur-2xl"
      >
        <div className="rounded-[2rem] bg-[#07100d] p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[.22em] text-emeraldx/95">CredFolio OS</p>
              <h3 className="mt-2 text-2xl font-black tracking-[-.05em] md:text-3xl">Student Achievement Command Center</h3>
            </div>
            <div className="rounded-full border border-emeraldx/20 bg-emeraldx/10 px-4 py-2 text-sm font-bold text-mintsoft">
              Ready for applications
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-[1.15fr_.85fr]">
            <div className="rounded-[1.7rem] border border-white/10 bg-black/25 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-white/50">Live resume preview</p>
                  <h4 className="mt-1 text-xl font-black">Internship Resume</h4>
                </div>
                <div className="rounded-2xl bg-emeraldx px-3 py-2 text-xs font-black text-ink">89%</div>
              </div>
              <div className="mt-4 grid gap-3">
                {[
                  ['Profile Summary', 'Strong opening written'],
                  ['Projects', '2 polished project bullets'],
                  ['Achievements', '3 verified entries'],
                ].map(([label, note]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[.045] px-4 py-3">
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="mt-1 text-xs text-white/50">{note}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-3">
              <GlowCard className="!rounded-[1.6rem] bg-white/[.045]">
                <p className="text-sm text-white/50">Public Portfolio</p>
                <p className="mt-2 text-2xl font-black">/u/tanish</p>
                <p className="mt-2 text-sm text-white/55">Share projects, leadership, and achievements with one clean link.</p>
              </GlowCard>
              <GlowCard className="!rounded-[1.6rem] bg-emeraldx/10">
                <p className="text-sm text-mintsoft/80">AI Writing Assistant</p>
                <p className="mt-2 text-xl font-black text-white">Turns rough notes into sharp student bullets.</p>
              </GlowCard>
            </div>
          </div>
        </div>
      </motion.div>

      <FloatingMiniCard title="3D scroll depth" subtitle="Visual system" className="absolute -left-4 bottom-10 hidden md:block" />
      <FloatingMiniCard title="Save as PDF" subtitle="Resume export" className="absolute -right-3 top-8 hidden md:block" />
    </div>
  );
}

function ParallaxRevealSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const leftY = useTransform(scrollYProgress, [0, 1], [120, -80]);
  const middleY = useTransform(scrollYProgress, [0, 1], [40, -20]);
  const rightY = useTransform(scrollYProgress, [0, 1], [170, -100]);
  const middleScale = useTransform(scrollYProgress, [0.2, 0.55, 0.9], [0.88, 1.02, 0.96]);

  return (
    <section ref={ref} className="relative px-4 py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <SectionTitle
          eyebrow="Parallax reveal"
          title="Feels like you're scrolling into the product."
          copy="Resume panels, vault modules, portfolio cards, and AI widgets reveal themselves in layers. CredFolio should feel like a premium student operating system, not a dead form page."
        />
        <div className="relative min-h-[36rem] perspective-card">
          <motion.div style={{ y: leftY }} className="absolute left-0 top-12 w-[42%] rounded-[2rem] bg-white/[.05] p-4 shadow-card-deep">
            <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-4">
              <p className="text-xs uppercase tracking-[.2em] text-white/40">Portfolio</p>
              <h3 className="mt-3 text-xl font-black">Leadership Profile</h3>
              <div className="mt-4 space-y-2">
                <div className="h-3 w-3/4 rounded-full bg-white/15" />
                <div className="h-3 w-full rounded-full bg-white/10" />
                <div className="h-3 w-5/6 rounded-full bg-white/10" />
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: middleY, scale: middleScale }}
            className="absolute left-1/2 top-0 z-10 w-[48%] -translate-x-1/2 rounded-[2.2rem] border border-emeraldx/15 bg-[#07100d] p-5 shadow-[0_30px_110px_rgba(0,0,0,.5)]"
          >
            <div className="rounded-[1.7rem] border border-white/10 bg-black/25 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[.22em] text-emeraldx/90">Resume Builder</p>
                  <p className="mt-2 text-2xl font-black">Internship Starter</p>
                </div>
                <div className="rounded-full bg-emeraldx px-3 py-2 text-xs font-black text-ink">Preview</div>
              </div>
              <div className="mt-4 grid gap-3">
                {['Objective', 'Projects', 'Achievements', 'Leadership'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[.05] px-4 py-3">
                    <p className="text-sm font-semibold">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div style={{ y: rightY }} className="absolute right-0 top-16 w-[40%] rounded-[2rem] bg-white/[.05] p-4 shadow-card-deep">
            <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-4">
              <p className="text-xs uppercase tracking-[.2em] text-white/40">AI Coach</p>
              <h3 className="mt-3 text-xl font-black">Polish this achievement</h3>
              <div className="mt-4 rounded-2xl bg-emeraldx/10 px-4 py-4 text-sm text-white/70">
                Convert rough notes into clean, professional, age-appropriate student writing.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Landing() {
  const featureCards = [
    {
      icon: <User size={22} />,
      title: 'Student Profile Builder',
      copy: 'Build a polished school-student profile with class, board, school, bio, links, and target opportunities.',
    },
    {
      icon: <Award size={22} />,
      title: 'Achievement Vault',
      copy: 'Capture Olympiads, school roles, volunteering, research, MUNs, competitions, and proof links in one system.',
    },
    {
      icon: <FileText size={22} />,
      title: 'Live Resume Builder',
      copy: 'Write and preview student resumes in real time for internships, Olympiads, NGOs, and abroad programs.',
    },
    {
      icon: <Globe2 size={22} />,
      title: 'Public Portfolio Pages',
      copy: 'Generate a clean shareable page like /u/tanish with projects, achievements, and contact details.',
    },
    {
      icon: <Brain size={22} />,
      title: 'AI Writing Assistant',
      copy: 'Gemini helps improve real content only. No fake achievements, no nonsense fluff.',
    },
    {
      icon: <Target size={22} />,
      title: 'Readiness Score',
      copy: 'See how complete your application profile is and what to improve next.',
    },
  ];

  const useCases = [
    'Internship application',
    'Olympiad / competition profile',
    'Research program application',
    'Summer school and abroad opportunities',
    'NGO / volunteering resume',
    'Tech / coding student portfolio',
  ];

  const templates = [
    'Minimal Student CV',
    'Internship Starter',
    'Olympiad Profile',
    'Tech Student Resume',
    'Abroad Program Profile',
    'NGO / Volunteering Resume',
  ];

  return (
    <main id="top" className="min-h-screen overflow-x-hidden bg-ink text-white">
      <AppShellBg />
      <LandingMenu />

      <section className="relative z-10 px-4 pb-12 pt-28 md:pt-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[.95fr_1.05fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emeraldx/20 bg-emeraldx/10 px-4 py-2 text-xs font-black uppercase tracking-[.24em] text-mintsoft">
              <Sparkles size={14} /> For Indian students, Class 8 to 12
            </div>
            <h1 className="mt-7 text-5xl font-black leading-[.96] tracking-[-.08em] md:text-7xl xl:text-[5.5rem]">
              Build your student profile before the opportunity finds you.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/62 md:text-xl">
              CredFolio turns scattered achievements, projects, certificates, school roles, and personal statements into a premium resume, a modern public portfolio, and an application-ready student presence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth">
                <Button>
                  Start building <ArrowRight size={16} />
                </Button>
              </Link>
              <a href="#features">
                <Button variant="secondary">Explore features</Button>
              </a>
            </div>
            <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 md:grid-cols-4">
              <MetricPill label="Resume modes" value="6" />
              <MetricPill label="Portfolio links" value="/u/*" />
              <MetricPill label="AI support" value="Gemini" />
              <MetricPill label="Export" value="PDF" />
            </div>
          </div>
          <HeroMockup />
        </div>
      </section>

      <section className="relative z-10 px-4 pb-6">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            ['ATS-friendly', 'Clean layouts that still feel premium'],
            ['Student-first', 'Built for CBSE, ICSE, IB, and state board students'],
            ['Opportunity-ready', 'Internships, Olympiads, MUNs, NGOs, summer schools, and more'],
          ].map(([title, copy]) => (
            <GlowCard key={title}>
              <p className="text-lg font-black">{title}</p>
              <p className="mt-2 text-sm leading-7 text-white/58">{copy}</p>
            </GlowCard>
          ))}
        </div>
      </section>

      <ParallaxRevealSection />

      <section id="features" className="relative z-10 px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Feature system"
            title="Not a boring resume form. A student achievement operating system."
            copy="Every module is designed to feel useful, visual, and premium — while staying practical for real student opportunities."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((card, idx) => (
              <motion.div key={card.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}>
                <GlowCard className="h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emeraldx/20 bg-emeraldx/10 text-mintsoft">
                    {card.icon}
                  </div>
                  <h3 className="mt-5 text-2xl font-black tracking-[-.04em]">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/58">{card.copy}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="use-cases" className="relative z-10 px-4 py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionTitle
            eyebrow="Use cases"
            title="Built around the actual lives of Indian school students."
            copy="Whether you're applying to an internship, adding a school council role, showing Olympiad ranks, or building a tech project portfolio, CredFolio organizes it cleanly."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {useCases.map((item) => (
              <GlowCard key={item} className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[.06] text-emeraldx">
                  <CheckCircle2 size={20} />
                </div>
                <p className="font-semibold text-white/86">{item}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      <section id="templates" className="relative z-10 px-4 py-24">
        <div className="mx-auto max-w-7xl rounded-[2.6rem] border border-white/10 bg-white/[.045] p-6 md:p-8">
          <SectionTitle
            eyebrow="Templates"
            title="Six student-focused resume modes in v1."
            copy="You asked for all of them, so all of them are in the system plan from day one."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {templates.map((template) => (
              <GlowCard key={template} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-black">{template}</p>
                  <p className="mt-2 text-sm text-white/55">Optimized for student applications and clear presentation.</p>
                </div>
                <ChevronRight className="shrink-0 text-emeraldx" />
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-24 pt-10">
        <div className="mx-auto max-w-6xl rounded-[2.6rem] border border-emeraldx/18 bg-gradient-to-br from-emeraldx/10 via-white/[.035] to-transparent p-8 text-center shadow-[0_25px_80px_rgba(19,231,164,.08)] md:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-emeraldx/18 bg-emeraldx/10 text-emeraldx">
            <Rocket size={30} />
          </div>
          <h2 className="mt-6 text-4xl font-black tracking-[-.06em] md:text-6xl">Start building a student profile that actually looks serious.</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/62">
            Turn your work into a polished, premium, application-ready identity — with resume, portfolio, and proof all in one place.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/auth">
              <Button>
                Launch CredFolio <ArrowRight size={16} />
              </Button>
            </Link>
            <a href="#top">
              <Button variant="secondary">Back to top</Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function AuthPage() {
  const { signIn, signUp, configured } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!configured) {
      navigate('/dashboard');
      return;
    }

    setLoading(true);
    try {
      const response = isLogin ? await signIn(email, password) : await signUp(email, password, fullName);
      if (response.error) {
        setError(response.error.message);
      } else {
        navigate('/dashboard');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-ink px-4 py-10 text-white">
      <AppShellBg />
      <div className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowRight className="rotate-180" size={16} /> Back
          </Link>
          <SectionTitle
            eyebrow="Auth"
            title="Welcome to CredFolio"
            copy="Create an account to save your student profile, achievements, resume drafts, and public portfolio."
          />
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {[
              ['Supabase Auth', 'Secure user access'],
              ['Portfolio page', 'Public URL /u/username'],
              ['Gemini Assistant', 'Writing support with guardrails'],
              ['Resume Export', 'Save as PDF from browser print'],
            ].map(([title, copy]) => (
              <GlowCard key={title}>
                <p className="font-black">{title}</p>
                <p className="mt-2 text-sm text-white/55">{copy}</p>
              </GlowCard>
            ))}
          </div>
        </div>

        <GlowCard className="relative overflow-hidden p-6 md:p-8">
          <div className="absolute right-[-3rem] top-[-3rem] h-32 w-32 rounded-full bg-emeraldx/10 blur-3xl" />
          <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/90">{isLogin ? 'Login' : 'Sign up'}</p>
          <h2 className="mt-3 text-3xl font-black tracking-[-.05em]">{isLogin ? 'Access your dashboard' : 'Create your student account'}</h2>
          {!configured && (
            <div className="mt-4 rounded-2xl border border-yellow-400/20 bg-yellow-400/10 px-4 py-3 text-sm text-yellow-100">
              Supabase env variables are missing. Demo mode is active — clicking continue will open the dashboard preview.
            </div>
          )}
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            {!isLogin && (
              <label className="grid gap-2 text-sm font-semibold text-white/80">
                Full name
                <input className={inputClass} value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </label>
            )}
            <label className="grid gap-2 text-sm font-semibold text-white/80">
              Email
              <input className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-white/80">
              Password
              <input className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
            </label>
            {error && <p className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm text-red-100">{error}</p>}
            <Button disabled={loading}>
              {loading ? 'Please wait...' : isLogin ? 'Continue' : 'Create account'}
            </Button>
          </form>
          <button className="mt-4 text-sm text-white/60 hover:text-white" onClick={() => setIsLogin((v) => !v)} type="button">
            {isLogin ? 'New here? Create an account' : 'Already have an account? Log in'}
          </button>
        </GlowCard>
      </div>
    </main>
  );
}

function useDashboardState() {
  const [profile, setProfile] = useState(demoProfile);
  const [achievements, setAchievements] = useState(demoAchievements);
  const [projects, setProjects] = useState(demoProjects);
  const [skills, setSkills] = useState(demoSkills);
  const [resume, setResume] = useState({
    template: 'Minimal Student CV',
    summary:
      'CBSE Class XII student with strong interest in technology, leadership, and structured student opportunities. Looking to apply problem-solving and initiative in meaningful programs and internships.',
  });

  const readiness = useMemo(() => {
    let score = 18;
    if (profile.full_name && profile.school_name && profile.class_grade) score += 16;
    if ((profile.github || profile.linkedin) && profile.email) score += 10;
    if (profile.short_bio?.length > 30) score += 10;
    if (achievements.length >= 3) score += 14;
    if (projects.length >= 1) score += 10;
    if (skills.length >= 3) score += 8;
    if (resume.summary?.length > 40) score += 8;
    if (profile.is_portfolio_public) score += 6;
    return Math.min(score, 98);
  }, [profile, achievements, projects, skills, resume]);

  return {
    profile,
    setProfile,
    achievements,
    setAchievements,
    addAchievement: (payload) => setAchievements((prev) => [{ id: crypto.randomUUID(), ...payload }, ...prev]),
    projects,
    setProjects,
    addProject: (payload) =>
      setProjects((prev) => [
        {
          id: crypto.randomUUID(),
          ...payload,
          tools: typeof payload.tools === 'string' ? payload.tools.split(',').map((x) => x.trim()) : payload.tools,
        },
        ...prev,
      ]),
    skills,
    setSkills,
    resume,
    setResume,
    readiness,
  };
}

function Dashboard() {
  const { user, signOut } = useAuth();
  const state = useDashboardState();
  const [tab, setTab] = useState('home');

  const dockItems = [
    { label: 'Home', icon: <Home size={20} />, onClick: () => setTab('home') },
    { label: 'Profile', icon: <User size={20} />, onClick: () => setTab('profile') },
    { label: 'Vault', icon: <Award size={20} />, onClick: () => setTab('vault') },
    { label: 'Projects', icon: <Layers3 size={20} />, onClick: () => setTab('projects') },
    { label: 'Resume', icon: <FileText size={20} />, onClick: () => setTab('resume') },
    { label: 'AI', icon: <Brain size={20} />, onClick: () => setTab('ai') },
    { label: 'Export', icon: <Printer size={20} />, onClick: () => setTab('export') },
  ];

  const quickActions = [
    { title: 'Add achievement', icon: <Plus size={18} />, onClick: () => setTab('vault') },
    { title: 'Track project', icon: <Layers3 size={18} />, onClick: () => setTab('projects') },
    { title: 'Build resume', icon: <FileText size={18} />, onClick: () => setTab('resume') },
    { title: 'Improve with AI', icon: <WandSparkles size={18} />, onClick: () => setTab('ai') },
  ];

  return (
    <main className="min-h-screen bg-ink pb-32 text-white">
      <AppShellBg />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-[2rem] border border-white/10 bg-white/[.045] px-5 py-4 backdrop-blur-xl">
          <div>
            <Link to="/" className="text-xl font-black tracking-[-.05em]">
              CredFolio<span className="text-emeraldx">.</span>
            </Link>
            <p className="mt-1 text-sm text-white/50">Premium student achievement command center</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to={`/u/${state.profile.username}`} className="hidden text-sm text-white/60 transition hover:text-white md:block">
              View public portfolio
            </Link>
            <Button variant="secondary" onClick={signOut}>
              <LogOut size={16} /> Logout
            </Button>
          </div>
        </header>

        {tab === 'home' && <DashboardHome state={state} user={user} quickActions={quickActions} setTab={setTab} />}
        {tab === 'profile' && <ProfileEditor state={state} />}
        {tab === 'vault' && <AchievementVault state={state} />}
        {tab === 'projects' && <ProjectTracker state={state} />}
        {tab === 'resume' && <ResumeBuilder state={state} />}
        {tab === 'ai' && <AIAssistant state={state} />}
        {tab === 'export' && <ExportPage state={state} />}
      </div>
      <Dock items={dockItems} />
    </main>
  );
}

function DashboardHome({ state, user, quickActions, setTab }) {
  const modules = [
    {
      title: 'Profile completion',
      body: 'Fill bio, school, board, and links to improve your application presence.',
      value: `${state.readiness}%`,
      icon: <LayoutDashboard size={20} />,
    },
    {
      title: 'Achievements stored',
      body: 'Track awards, school roles, MUNs, Olympiads, volunteering, and proof.',
      value: `${state.achievements.length}`,
      icon: <Award size={20} />,
    },
    {
      title: 'Projects tracked',
      body: 'Convert project work into strong bullets and publish it on your portfolio.',
      value: `${state.projects.length}`,
      icon: <Workflow size={20} />,
    },
    {
      title: 'Public portfolio',
      body: `Share ${state.profile.username ? `/u/${state.profile.username}` : '/u/username'} with mentors and opportunity forms.`,
      value: state.profile.is_portfolio_public ? 'Live' : 'Private',
      icon: <Globe2 size={20} />,
    },
  ];

  const suggestions = [
    'Add measurable outcomes to at least 2 achievements.',
    'Include one more polished project bullet for your best project.',
    'Add certificate / proof links for higher trust.',
    'Improve your summary for internship-specific applications.',
  ];

  return (
    <section className="mt-8 grid gap-5">
      <div className="grid gap-5 xl:grid-cols-[1.08fr_.92fr]">
        <GlowCard className="overflow-hidden p-6 md:p-8">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(19,231,164,.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,.05),transparent_28%)]" />
          <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Dashboard</p>
          <h1 className="mt-4 text-4xl font-black tracking-[-.06em] md:text-5xl">
            Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''}.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/60">
            Your student profile is shaping up. Keep building your resume, portfolio, and achievement system so you're ready when opportunities show up.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <MetricPill label="Readiness score" value={`${state.readiness}%`} />
            <MetricPill label="Resume template" value={state.resume.template.split(' ')[0]} />
            <MetricPill label="Portfolio" value={state.profile.is_portfolio_public ? 'Public' : 'Private'} />
          </div>
        </GlowCard>

        <GlowCard className="p-6">
          <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Quick actions</p>
          <div className="mt-5 grid gap-3">
            {quickActions.map((action) => (
              <button key={action.title} onClick={action.onClick} className="dashboard-tile text-left" type="button">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emeraldx/10 text-emeraldx">{action.icon}</div>
                <div>
                  <p className="font-black">{action.title}</p>
                  <p className="mt-1 text-sm text-white/55">Jump straight into that module.</p>
                </div>
                <ChevronRight className="ml-auto text-white/45" />
              </button>
            ))}
          </div>
        </GlowCard>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {modules.map((module) => (
          <div key={module.title} className="dashboard-tile h-full">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emeraldx/15 bg-emeraldx/10 text-emeraldx">
              {module.icon}
            </div>
            <p className="mt-5 text-3xl font-black tracking-[-.05em]">{module.value}</p>
            <p className="mt-2 font-semibold">{module.title}</p>
            <p className="mt-2 text-sm leading-7 text-white/55">{module.body}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_.95fr]">
        <GlowCard className="p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Live resume preview</p>
              <h2 className="mt-2 text-3xl font-black tracking-[-.05em]">{state.resume.template}</h2>
            </div>
            <Button variant="secondary" onClick={() => setTab('resume')}>
              Edit resume
            </Button>
          </div>
          <div className="mt-6">
            <ResumePreview profile={state.profile} achievements={state.achievements} projects={state.projects} skills={state.skills} resume={state.resume} compact />
          </div>
        </GlowCard>

        <div className="grid gap-5">
          <GlowCard className="p-6">
            <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Opportunity checklist</p>
            <div className="mt-5 grid gap-3">
              {suggestions.map((suggestion) => (
                <div key={suggestion} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[.04] px-4 py-4">
                  <div className="mt-0.5 text-emeraldx">
                    <Star size={16} />
                  </div>
                  <p className="text-sm leading-7 text-white/75">{suggestion}</p>
                </div>
              ))}
            </div>
          </GlowCard>

          <GlowCard className="p-6">
            <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Recent achievements</p>
            <div className="mt-4 grid gap-3">
              {state.achievements.slice(0, 3).map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[.04] px-4 py-4">
                  <p className="text-sm uppercase tracking-[.2em] text-white/40">{item.category}</p>
                  <p className="mt-1 font-bold">{item.title}</p>
                  <p className="mt-1 text-sm text-white/55">{item.description}</p>
                </div>
              ))}
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}

function FormField({ label, children, className = '' }) {
  return (
    <label className={cn('grid gap-2 text-sm font-semibold text-white/80', className)}>
      <span>{label}</span>
      {children}
    </label>
  );
}

function ProfileEditor({ state }) {
  const [profile, setProfile] = useState(state.profile);

  return (
    <section className="mt-8">
      <GlowCard className="p-6 md:p-8">
        <SectionTitle
          eyebrow="Profile"
          title="Build your student identity"
          copy="Keep your public links, student context, and bio polished so the rest of your applications feel stronger."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            ['Full name', 'full_name'],
            ['Username', 'username'],
            ['Class / Grade', 'class_grade'],
            ['School name', 'school_name'],
            ['Board', 'board'],
            ['City', 'city'],
            ['Country', 'country'],
            ['Email', 'email'],
            ['Phone', 'phone'],
            ['LinkedIn', 'linkedin'],
            ['GitHub', 'github'],
            ['Portfolio link', 'portfolio_link'],
          ].map(([label, key]) => (
            <FormField key={key} label={label}>
              <input className={inputClass} value={profile[key] || ''} onChange={(e) => setProfile({ ...profile, [key]: e.target.value })} />
            </FormField>
          ))}
          <FormField label="Short bio" className="md:col-span-2">
            <textarea className={cn(inputClass, 'min-h-32')} value={profile.short_bio || ''} onChange={(e) => setProfile({ ...profile, short_bio: e.target.value })} />
          </FormField>
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.04] px-4 py-4">
          <input
            id="portfolio_public"
            type="checkbox"
            checked={!!profile.is_portfolio_public}
            onChange={(e) => setProfile({ ...profile, is_portfolio_public: e.target.checked })}
          />
          <label htmlFor="portfolio_public" className="text-sm text-white/75">
            Make portfolio public at <span className="font-bold text-white">/u/{profile.username || 'username'}</span>
          </label>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => state.setProfile(profile)}>Save profile</Button>
          <Link to={`/u/${profile.username}`}>
            <Button variant="secondary">Preview public page</Button>
          </Link>
        </div>
      </GlowCard>
    </section>
  );
}

function AchievementVault({ state }) {
  const [form, setForm] = useState({
    title: '',
    category: 'Olympiads',
    organization: '',
    level: 'School',
    description: '',
    certificate_url: '',
    proof_status: '',
  });

  return (
    <section className="mt-8 grid gap-5 xl:grid-cols-[.86fr_1.14fr]">
      <GlowCard className="p-6">
        <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Achievement Vault</p>
        <h2 className="mt-3 text-3xl font-black tracking-[-.05em]">Add a new achievement</h2>
        <form
          className="mt-6 grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            state.addAchievement(form);
            setForm({
              title: '',
              category: 'Olympiads',
              organization: '',
              level: 'School',
              description: '',
              certificate_url: '',
              proof_status: '',
            });
          }}
        >
          {[
            ['Title', 'title'],
            ['Category', 'category'],
            ['Organization', 'organization'],
            ['Level', 'level'],
            ['Certificate / proof link', 'certificate_url'],
            ['Proof status', 'proof_status'],
          ].map(([label, key]) => (
            <FormField key={key} label={label}>
              <input className={inputClass} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </FormField>
          ))}
          <FormField label="Description">
            <textarea className={cn(inputClass, 'min-h-28')} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </FormField>
          <Button>Add achievement</Button>
        </form>
      </GlowCard>

      <div className="grid gap-4">
        {state.achievements.map((item) => (
          <div key={item.id} className="dashboard-tile">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[.22em] text-emeraldx/90">{item.category} · {item.level}</p>
                <h3 className="mt-2 text-2xl font-black tracking-[-.04em]">{item.title}</h3>
                <p className="mt-1 text-sm text-white/48">{item.organization}</p>
              </div>
              {item.proof_status && <div className="rounded-full border border-white/10 bg-white/[.05] px-3 py-2 text-xs font-bold">{item.proof_status}</div>}
            </div>
            <p className="mt-4 text-sm leading-7 text-white/62">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectTracker({ state }) {
  const [form, setForm] = useState({
    title: '',
    type: 'App',
    tools: '',
    description: '',
    role: '',
    problem_solved: '',
    outcome: '',
    github_url: '',
    live_url: '',
    resume_bullet: '',
  });

  return (
    <section className="mt-8 grid gap-5 xl:grid-cols-[.86fr_1.14fr]">
      <GlowCard className="p-6">
        <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Project Tracker</p>
        <h2 className="mt-3 text-3xl font-black tracking-[-.05em]">Add a project</h2>
        <form
          className="mt-6 grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            state.addProject(form);
            setForm({
              title: '',
              type: 'App',
              tools: '',
              description: '',
              role: '',
              problem_solved: '',
              outcome: '',
              github_url: '',
              live_url: '',
              resume_bullet: '',
            });
          }}
        >
          {[
            ['Project title', 'title'],
            ['Type', 'type'],
            ['Tech stack / tools (comma-separated)', 'tools'],
            ['Role', 'role'],
            ['Problem solved', 'problem_solved'],
            ['Outcome', 'outcome'],
            ['GitHub link', 'github_url'],
            ['Live demo link', 'live_url'],
            ['Resume bullet', 'resume_bullet'],
          ].map(([label, key]) => (
            <FormField key={key} label={label}>
              <input className={inputClass} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </FormField>
          ))}
          <FormField label="Description">
            <textarea className={cn(inputClass, 'min-h-28')} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </FormField>
          <Button>Add project</Button>
        </form>
      </GlowCard>

      <div className="grid gap-4">
        {state.projects.map((item) => (
          <div key={item.id} className="dashboard-tile">
            <p className="text-xs uppercase tracking-[.22em] text-emeraldx/90">{item.type}</p>
            <h3 className="mt-2 text-2xl font-black tracking-[-.04em]">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/62">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(item.tools || []).map((tool) => (
                <span key={tool} className="rounded-full border border-white/10 bg-white/[.05] px-3 py-2 text-xs font-semibold text-white/70">
                  {tool}
                </span>
              ))}
            </div>
            {item.resume_bullet && (
              <div className="mt-4 rounded-2xl border border-emeraldx/12 bg-emeraldx/8 px-4 py-4 text-sm text-white/75">
                <span className="font-black text-mintsoft">Resume bullet:</span> {item.resume_bullet}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function ResumePreview({ profile, achievements, projects, skills, resume, compact = false }) {
  return (
    <article className={cn('printArea rounded-[2rem] bg-white text-neutral-900 shadow-[0_20px_80px_rgba(0,0,0,.2)]', compact ? 'p-5 md:p-6' : 'p-8')}>
      <h1 className="text-3xl font-black tracking-[-.05em] md:text-4xl">{profile.full_name}</h1>
      <p className="mt-2 text-sm text-neutral-600">
        {profile.class_grade} · {profile.school_name} · {profile.city}, {profile.country} · {profile.email}
      </p>
      <ResumeSection title="Summary">
        <p>{resume.summary || profile.short_bio}</p>
      </ResumeSection>
      <ResumeSection title="Skills">
        <p>{skills.join(' · ')}</p>
      </ResumeSection>
      <ResumeSection title="Projects">
        {projects.map((project) => (
          <p key={project.id}>
            <b>{project.title}:</b> {project.resume_bullet || project.description}
          </p>
        ))}
      </ResumeSection>
      <ResumeSection title="Achievements">
        {achievements.map((achievement) => (
          <p key={achievement.id}>
            <b>{achievement.title}:</b> {achievement.description}
          </p>
        ))}
      </ResumeSection>
    </article>
  );
}

function ResumeSection({ title, children }) {
  return (
    <section className="mt-6 text-sm leading-6">
      <h2 className="border-b border-neutral-300 pb-1 text-xs font-black uppercase tracking-[.18em]">{title}</h2>
      <div className="mt-2 grid gap-1.5">{children}</div>
    </section>
  );
}

function ResumeBuilder({ state }) {
  const [resume, setResume] = useState(state.resume);
  return (
    <section className="mt-8 grid gap-5 xl:grid-cols-[.86fr_1.14fr]">
      <GlowCard className="p-6 md:p-8">
        <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Resume Builder</p>
        <h2 className="mt-3 text-3xl font-black tracking-[-.05em]">Create a polished student resume</h2>
        <div className="mt-6 grid gap-4">
          <FormField label="Template">
            <select className={inputClass} value={resume.template} onChange={(e) => setResume({ ...resume, template: e.target.value })}>
              {[
                'Minimal Student CV',
                'Internship Starter',
                'Olympiad Profile',
                'Tech Student Resume',
                'Abroad Program Profile',
                'NGO / Volunteering Resume',
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Objective / summary">
            <textarea className={cn(inputClass, 'min-h-44')} value={resume.summary} onChange={(e) => setResume({ ...resume, summary: e.target.value })} />
          </FormField>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => state.setResume(resume)}>Save resume</Button>
          <Button variant="secondary" onClick={() => window.print()}>
            Save as PDF
          </Button>
        </div>
      </GlowCard>
      <ResumePreview profile={state.profile} achievements={state.achievements} projects={state.projects} skills={state.skills} resume={resume} />
    </section>
  );
}

async function callAI(input, setOutput) {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task: 'Polish student writing without inventing achievements', input }),
    });
    const data = await response.json();
    setOutput(data.text || 'No AI response received.');
  } catch {
    setOutput(
      'AI route unavailable locally unless running on Vercel. For now: focus on action, context, measurable outcome, and proof link.',
    );
  }
}

function AIAssistant() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  return (
    <section className="mt-8">
      <GlowCard className="p-6 md:p-8">
        <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">AI Writing Assistant</p>
        <h2 className="mt-3 text-3xl font-black tracking-[-.05em]">Polish your real work, not fake it.</h2>
        <div className="mt-4 rounded-2xl border border-emeraldx/12 bg-emeraldx/10 px-4 py-4 text-sm text-white/72">
          CredFolio helps polish your real work. Do not add achievements you cannot verify.
        </div>
        <textarea
          className={cn(inputClass, 'mt-6 min-h-44')}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste rough notes for an achievement, student bio, or project description"
        />
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => callAI(input, setOutput)}>
            <Brain size={16} /> Polish with Gemini
          </Button>
        </div>
        {output && <pre className="mt-6 whitespace-pre-wrap rounded-[1.5rem] border border-white/10 bg-black/30 p-5 text-sm leading-7 text-mintsoft">{output}</pre>}
      </GlowCard>
    </section>
  );
}

function ExportPage({ state }) {
  return (
    <section className="mt-8 grid gap-5 xl:grid-cols-[.8fr_1.2fr]">
      <GlowCard className="p-6 md:p-8">
        <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Export</p>
        <h2 className="mt-3 text-3xl font-black tracking-[-.05em]">Print-ready student resume</h2>
        <p className="mt-4 text-white/62">
          Click the button below and choose <b>Save as PDF</b> in your browser print dialog. This keeps v1 simple and reliable.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => window.print()}>
            <Printer size={16} /> Save resume as PDF
          </Button>
          <Button variant="secondary" onClick={() => navigator.clipboard.writeText(state.resume.summary || state.profile.short_bio)}>
            <Copy size={16} /> Copy bio
          </Button>
        </div>
      </GlowCard>
      <ResumePreview profile={state.profile} achievements={state.achievements} projects={state.projects} skills={state.skills} resume={state.resume} />
    </section>
  );
}

function PublicPortfolio() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    async function load() {
      if (!supabase) {
        setProfile(demoProfile);
        setAchievements(demoAchievements);
        setProjects(demoProjects);
        return;
      }
      const profileResponse = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username)
        .eq('is_portfolio_public', true)
        .maybeSingle();
      if (profileResponse.data) {
        setProfile(profileResponse.data);
        const [achievementsResponse, projectsResponse] = await Promise.all([
          supabase.from('achievements').select('*').eq('user_id', profileResponse.data.id),
          supabase.from('projects').select('*').eq('user_id', profileResponse.data.id),
        ]);
        setAchievements(achievementsResponse.data || []);
        setProjects(projectsResponse.data || []);
      }
    }
    load();
  }, [username]);

  if (!profile) {
    return <main className="grid min-h-screen place-items-center bg-ink text-white">Portfolio not found.</main>;
  }

  return (
    <main className="min-h-screen bg-ink px-4 py-12 text-white">
      <AppShellBg />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/[.045] p-6 md:p-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowRight className="rotate-180" size={16} /> Back to CredFolio
          </Link>
          <p className="mt-6 text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">/u/{profile.username}</p>
          <h1 className="mt-4 text-5xl font-black tracking-[-.07em] md:text-7xl">{profile.full_name}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/65">{profile.short_bio}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/65">
            <div className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2">{profile.class_grade}</div>
            <div className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2">{profile.school_name}</div>
            <div className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2">{profile.city}, {profile.country}</div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <GlowCard className="p-6">
            <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Projects</p>
            <div className="mt-5 grid gap-4">
              {projects.map((project) => (
                <div key={project.id} className="rounded-[1.5rem] border border-white/10 bg-white/[.04] p-4">
                  <p className="text-xs uppercase tracking-[.2em] text-white/40">{project.type}</p>
                  <h3 className="mt-2 text-2xl font-black">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">{project.description}</p>
                </div>
              ))}
            </div>
          </GlowCard>
          <GlowCard className="p-6">
            <p className="text-sm font-black uppercase tracking-[.24em] text-emeraldx/95">Achievements</p>
            <div className="mt-5 grid gap-4">
              {achievements.map((item) => (
                <div key={item.id} className="rounded-[1.5rem] border border-white/10 bg-white/[.04] p-4">
                  <p className="text-xs uppercase tracking-[.2em] text-white/40">{item.category}</p>
                  <h3 className="mt-2 text-2xl font-black">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">{item.description}</p>
                </div>
              ))}
            </div>
          </GlowCard>
        </div>
      </div>
    </main>
  );
}

function Protected({ children }) {
  const { user, loading, configured } = useAuth();
  if (loading) {
    return <main className="grid min-h-screen place-items-center bg-ink text-white">Loading...</main>;
  }
  if (!configured) return children;
  return user ? children : <Navigate to="/auth" />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/dashboard"
        element={
          <Protected>
            <Dashboard />
          </Protected>
        }
      />
      <Route path="/u/:username" element={<PublicPortfolio />} />
    </Routes>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>,
);
