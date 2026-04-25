"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowRight,
  FaExternalLinkAlt, FaTwitter, FaLinkedinIn, FaInstagram,
  FaBars, FaTimes,
} from 'react-icons/fa';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// ─── DATA ─────────────────────────────────────────────────────────────────────

const slides = [
  {
    id: 1,
    video:
      'https://res.cloudinary.com/dlqghpqb6/video/upload/f_auto,q_auto,vc_auto/SaveGram.App_AQMp7EAh9bp7uK6JedAp_fYMggtVpFeDMuRFqyS8wU1yYHRVOG2XSuofog-fiSGF3CpNl1_xs_RNwDaDn-C5_BPG2_LoC-EEh6z8px8_ophhqz.mp4',
    poster:
      'https://images.unsplash.com/photo-1532187891997-5971df3f746d?q=80&w=2070',
    tag: 'Infrastructure',
    title: 'Building Infrastructure,\nTransforming Communities',
    subtitle:
      'Strategic leadership in large-scale infrastructure projects with a focus on sustainable growth.',
    btnText: 'Our Infrastructure',
  },
  {
    id: 2,
    video:
      'https://res.cloudinary.com/dlqghpqb6/video/upload/f_auto,q_auto,vc_auto/SaveGram.App_AQN6hJ69bj9ZWVPycCiQUI72XfcXtATsv5R0eMJC1R6leU5Ckd7qvGllkpyNXb5LGhnYrB7vxNL4SLDF1DQSKAjiycCgVtgGwWlhxDs_tz3un3.mp4',
    poster:
      'https://images.unsplash.com/photo-1579154235602-282e09b95af3?q=80&w=2070',
    tag: 'Humanitarian',
    title: 'Leadership with \nHumanitarian Purpose',
    subtitle:
      'Bridging the gap between industrial excellence and social responsibility.',
    btnText: 'View Projects',
  },
];

const galleryPhotos = [
  { id: 1, src: '/image/g3.jpeg', name: 'Strategic Partnerships', desc: 'Shared Visions for a Sustainable Future.' },
  { id: 2, src: '/image/g1.jpeg', name: 'Global Leaders', desc: 'Collaborating with Global Leaders to Drive Change.' },
  { id: 3, src: '/image/g2.jpeg', name: 'Leadership in Action', desc: 'Keynote engagement during the Excellence in Engineering awards.' },
  { id: 4, src: '/image/g4.jpeg', name: 'Diplomatic Envoy', desc: 'Strategic briefing on international trade and bilateral relations.' },
  { id: 5, src: '/image/g5.jpeg', name: 'Global Outreach', desc: 'Bridging the gap between technical research and real-world application.' },
  { id: 6, src: '/image/g6.jpeg', name: 'Special Delegate', desc: 'Driving Progress Through Meaningful Dialogue.' },
  { id: 7, src: '/image/g7.jpeg', name: 'Healthcare Hub', desc: 'Roundtable discussion on urban transformation and smart city logistics.' },
  { id: 8, src: '/image/g8.jpeg', name: 'Philanthropic Partner', desc: 'Launch event for the humanitarian education initiative.' },
  { id: 9, src: '/image/g9.jpeg', name: 'Global Leaders', desc: 'Building Legacies Through Collective Excellence.' },
];

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Khanna',
    initials: 'RK',
    role: 'CEO, Homage Infratech',
    text: 'The digital transformation Manoj brought to our real estate ventures was seamless. Our lead generation increased by 40% within the first quarter.',
  },
  {
    id: 2,
    name: 'Sandeep Gupta',
    initials: 'SG',
    role: 'Senior Partner, AKRV & Associates',
    text: "Manoj's ability to simplify complex accounting services into a clean, professional web presence is unmatched. A true asset for any corporate brand.",
  },
  {
    id: 3,
    name: 'Rotary District 3011',
    initials: 'RC',
    role: 'Community Leadership',
    text: "Manoj's presidency has seen unprecedented growth in community welfare. He truly balances business logic with human empathy.",
  },
];

const stats = [
  { num: '25+', label: 'Years Experience' },
  { num: '1500+', label: 'Projects Completed' },
  { num: '500+', label: 'Happy Clients' },
  { num: '100+', label: 'Technologies' },
];

const impactAreas = [
  {
    image: '/image/blood.jpeg',
    title: 'Healthcare Hub',
    description: 'Leading massive medical camps and blood donation drives across the Haryana industrial belt.',
    skills: [
      { name: 'Medical Camps', pct: 95 },
      { name: 'Blood Donation', pct: 88 },
      { name: 'Health Awareness', pct: 85 },
    ],
  },
  {
    image: '/image/school.jpeg',
    title: 'Vocational Skill',
    description: 'Empowering local youth in Sector-14 with professional industrial training workshops.',
    skills: [
      { name: 'Industrial Training', pct: 82 },
      { name: 'Youth Mentorship', pct: 78 },
      { name: 'Skill Development', pct: 85 },
    ],
  },
  {
    image: '/image/study.jpeg',
    title: 'Education First',
    description: 'Developing scholarship programs for the families of industrial workers in Faridabad.',
    skills: [
      { name: 'Scholarships', pct: 90 },
      { name: 'Worker Support', pct: 88 },
      { name: 'Academic Grants', pct: 72 },
    ],
  },
];

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Wall of Love', id: 'love' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(8,8,8,0.97)' : 'rgba(8,8,8,0.55)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.08)'
          : '1px solid transparent',
      }}
    >
      <div className="flex items-center justify-between px-6 md:px-16 py-4">

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="font-semibold text-sm tracking-wide text-gray-300 hover:text-white transition-colors relative group"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-0.5 bg-white w-0 group-hover:w-full transition-all duration-300 rounded-full" />
            </button>
          ))}
        </div>

        {/* Animated Logo */}
        <button
          onClick={() => scrollTo('hero')}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          style={{
            width: logoHovered ? 148 : 46,
            height: 46,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'width 0.4s cubic-bezier(0.34,1.56,0.64,1)',
          }}
        >
          <div
            style={{
              border: '2px solid white',
              borderRadius: '9999px',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: logoHovered ? 'white' : 'transparent',
              overflow: 'hidden',
              padding: '0 14px',
              transition: 'background 0.3s ease',
            }}
          >
            <AnimatePresence mode="wait">
              {logoHovered ? (
                <motion.span
                  key="full"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    fontWeight: 800,
                    fontSize: 11,
                    letterSpacing: '0.06em',
                    color: '#080808',
                    whiteSpace: 'nowrap',
                  }}
                >
                  MANOJ SACHDEV
                </motion.span>
              ) : (
                <motion.span
                  key="initials"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    fontWeight: 900,
                    fontSize: 14,
                    letterSpacing: '0.12em',
                    color: 'white',
                  }}
                >
                  MS
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </button>

        {/* Desktop Socials */}
        <div className="hidden md:flex gap-5 items-center">
          {[
            { Icon: FaTwitter, href: '#' },
            { Icon: FaLinkedinIn, href: '#' },
            { Icon: FaInstagram, href: '#' },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="text-gray-500 hover:text-white transition-colors"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left font-semibold text-base text-gray-300 hover:text-white py-1 transition-colors"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {link.label}
              </button>
            ))}
            <div className="flex gap-5 mt-2">
              {[FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-500 hover:text-white transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.25;
    const start = () => {
      audio.play().catch(() => {});
      window.removeEventListener('click', start);
      window.removeEventListener('touchstart', start);
    };
    window.addEventListener('click', start);
    window.addEventListener('touchstart', start);
    return () => {
      window.removeEventListener('click', start);
      window.removeEventListener('touchstart', start);
    };
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <audio ref={audioRef} loop playsInline preload="auto">
        <source
          src="https://res.cloudinary.com/dlqghpqb6/video/upload/v1777013581/Warm-Memories-Emotional-Inspiring-Piano_chosic.com_tf5yx5.mp3"
          type="audio/mpeg"
        />
      </audio>

      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        speed={1800}
        navigation
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <video
                autoPlay
                muted
                loop
                playsInline
                key={slide.video}
                poster={slide.poster}
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source src={slide.video} type="video/mp4" />
              </video>

              {/* Dark overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(105deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.1) 100%)',
                }}
              />

              {/* Content — pinned to bottom left */}
              <div className="relative z-10 flex h-full items-end pb-28 px-8 md:px-24">
                <div className="max-w-3xl">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 mb-5"
                  >
                    <span className="w-6 h-px bg-blue-400" />
                    <span className="text-blue-400 text-xs tracking-[0.3em] uppercase font-semibold">
                      {slide.tag}
                    </span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1 }}
                    className="text-4xl md:text-6xl font-black text-white leading-tight mb-6"
                    style={{ whiteSpace: 'pre-line' }}
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-slate-300 text-lg md:text-xl mb-10 max-w-xl leading-relaxed"
                  >
                    {slide.subtitle}
                  </motion.p>

                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="group flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 font-bold uppercase tracking-widest text-white text-sm transition-all hover:bg-blue-700 hover:gap-5 hover:shadow-[0_0_25px_rgba(37,99,235,0.4)]"
                    style={{ border: 'none', cursor: 'pointer' }}
                  >
                    {slide.btnText}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-6 md:px-16"
      style={{ background: '#080808' }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 text-gray-600 text-xs tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-gray-700" />
            Who I Am
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            About<br />Manoj Sachdev
          </h2>
          <p className="text-gray-400 leading-relaxed mb-8 text-sm md:text-base">
            Hello! I&apos;m Manoj Sachdev. As the Founder of &ldquo;Mod Scaff&rdquo;, Manoj
            Sachdeva has redefined infrastructure safety. From the &ldquo;Z-Morh Tunnel&rdquo; to
            the &ldquo;Tehri Dam&rdquo;, his leadership in &ldquo;IMT Faridabad&rdquo; stands as a
            testament to ISO-certified precision and national-scale impact.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="p-5 rounded-xl hover:-translate-y-1 transition-all cursor-default"
                style={{
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: '#111',
                }}
              >
                <div className="text-3xl font-black text-white">{s.num}</div>
                <div className="text-gray-600 text-xs mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right — personal info card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div
            className="p-8 md:p-10 rounded-2xl"
            style={{
              background: '#111',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <h3 className="font-bold text-lg text-white mb-6">Personal Info</h3>
            {[
              { key: 'Name', val: 'Manoj Sachdev' },
              { key: 'Role', val: 'Founder, Mod Scaff' },
              { key: 'Location', val: 'Faridabad, India' },
              { key: 'Email', val: 'manoj@email.com' },
              { key: 'Available', val: '✔ For Collaboration', green: true },
            ].map((item) => (
              <div
                key={item.key}
                className="flex justify-between py-3.5"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <span className="text-gray-600 text-sm">{item.key}</span>
                <span
                  className={`text-sm font-medium ${
                    (item as { green?: boolean }).green ? 'text-green-400' : 'text-white'
                  }`}
                >
                  {item.val}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────

function Skills() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target
              .querySelectorAll<HTMLElement>('[data-width]')
              .forEach((bar) => {
                bar.style.width = bar.dataset.width + '%';
              });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 px-6 md:px-16"
      style={{ background: '#080808' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 text-gray-600 text-xs tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-gray-700" />
            Impact & Skills
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            SERVICE ABOVE SELF
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {impactAreas.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl hover:-translate-y-2 transition-all duration-300"
              style={{
                background: '#111',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div className="relative w-full h-44 mb-6 overflow-hidden rounded-xl bg-[#1a1a1a]">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold text-xl text-white mb-3">{cat.title}</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                {cat.description}
              </p>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs mb-1.5 uppercase tracking-wider">
                      <span className="text-gray-400">{skill.name}</span>
                      <span className="text-gray-600">{skill.pct}%</span>
                    </div>
                    <div className="h-0.5 rounded bg-[#2a2a2a] overflow-hidden">
                      <div
                        data-width={skill.pct}
                        style={{
                          height: '100%',
                          width: 0,
                          background: 'linear-gradient(90deg, #2563eb, #60a5fa)',
                          borderRadius: 2,
                          transition:
                            'width 1.6s cubic-bezier(0.17, 0.55, 0.55, 1)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────

function Gallery() {
  return (
    <section id="gallery" className="py-24" style={{ background: '#080808' }}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 text-gray-600 text-xs tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-gray-700" />
            Eminent Engagements
            <span className="w-8 h-px bg-gray-700" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Engagements with Eminent Personalities
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {galleryPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-2xl bg-[#1a1a1a] break-inside-avoid"
            >
              <Image
                src={photo.src}
                alt={photo.name}
                width={600}
                height={800}
                className="w-full h-auto object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
                }}
              >
                <h3 className="text-white text-lg font-bold mb-1">
                  {photo.name}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {photo.desc}
                </p>
                <div className="w-8 h-0.5 bg-blue-400 mt-3 scale-x-0 origin-left transition-transform duration-500 delay-150 group-hover:scale-x-100 rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WALL OF LOVE ─────────────────────────────────────────────────────────────

function WallOfLove() {
  return (
    <section id="love" className="py-24" style={{ background: '#080808' }}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 text-gray-600 text-xs tracking-widest uppercase mb-3">
              <span className="w-8 h-px bg-gray-700" />
              Testimonials
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Wall of Love
            </h2>
            <p className="text-slate-600 mt-2 text-sm">
              Industry insights and community leadership
            </p>
          </div>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-xl font-bold transition-all hover:-translate-y-0.5 text-sm whitespace-nowrap"
          >
            LinkedIn Profile <FaExternalLinkAlt size={13} />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-3xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background: '#111',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div
                className="text-blue-500 text-5xl font-serif mb-4 leading-none"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                &ldquo;
              </div>
              <p className="text-slate-400 italic leading-relaxed mb-8 text-sm">
                {item.text}
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm text-blue-400"
                  style={{ background: 'rgba(37,99,235,0.12)' }}
                >
                  {item.initials}
                </div>
                <div>
                  <div className="font-bold text-white text-sm uppercase tracking-wide">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-600 tracking-widest uppercase mt-0.5">
                    {item.role}
                  </div>
                </div>
              </div>
              {/* bottom glow line on hover */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-16"
      style={{ background: '#080808' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 text-gray-600 text-xs tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-gray-700" />
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Let&apos;s Work<br />Together
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {/* Contact info */}
          <div>
            <p className="text-gray-500 leading-relaxed mb-10 text-sm">
              Have a project in mind? I&apos;d love to hear about it. Send me a
              message and let&apos;s create something amazing together.
            </p>
            {[
              { icon: FaEnvelope, label: 'Email', value: 'manoj@email.com' },
              { icon: FaPhone, label: 'Phone', value: '+91 98765 43210' },
              { icon: FaMapMarkerAlt, label: 'Location', value: 'Faridabad, India' },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 mb-6 group cursor-default"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:bg-white group-hover:text-black text-gray-500"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <Icon size={13} />
                </div>
                <div>
                  <p className="font-semibold text-xs text-white">{label}</p>
                  <p className="text-gray-500 text-sm">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              {['Name', 'Email'].map((f) => (
                <div key={f} className="flex flex-col gap-1.5">
                  <label className="text-xs text-gray-600 uppercase tracking-widest">
                    {f}
                  </label>
                  <input
                    type={f === 'Email' ? 'email' : 'text'}
                    placeholder={`Your ${f.toLowerCase()}`}
                    className="px-3 py-3 rounded-lg text-sm text-white placeholder:text-gray-700 outline-none"
                    style={{
                      background: '#111',
                      border: '1px solid rgba(255,255,255,0.09)',
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-gray-600 uppercase tracking-widest">
                Subject
              </label>
              <input
                type="text"
                placeholder="Project enquiry"
                className="px-3 py-3 rounded-lg text-sm text-white placeholder:text-gray-700 outline-none"
                style={{
                  background: '#111',
                  border: '1px solid rgba(255,255,255,0.09)',
                }}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-gray-600 uppercase tracking-widest">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell me about your project..."
                className="px-3 py-3 rounded-lg text-sm text-white placeholder:text-gray-700 outline-none resize-y"
                style={{
                  background: '#111',
                  border: '1px solid rgba(255,255,255,0.09)',
                }}
              />
            </div>
            <button
              className="flex items-center gap-2 self-start px-7 py-3.5 bg-white text-black font-bold rounded-lg hover:-translate-y-0.5 transition-transform text-sm"
              style={{ cursor: 'pointer', border: 'none' }}
            >
              Send Message <FaArrowRight size={11} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      className="flex flex-col md:flex-row justify-between items-center gap-4 px-6 md:px-16 py-6"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        background: '#080808',
      }}
    >
      <p className="text-gray-700 text-sm">
        © 2024 Manoj Sachdev. All rights reserved.
      </p>
      <div className="flex gap-5">
        {[FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
          <a
            key={i}
            href="#"
            className="text-gray-700 hover:text-white transition-colors"
          >
            <Icon size={15} />
          </a>
        ))}
      </div>
    </footer>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main style={{ background: '#080808' }}>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Gallery />
      <WallOfLove />
      <Contact />
      <Footer />
    </main>
  );
}
