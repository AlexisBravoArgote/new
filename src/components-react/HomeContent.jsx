// src/App.jsx
import React, { useEffect, useMemo, useRef, useState, useCallback, useId } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const __MOTION_USED = Boolean(motion); // eslint-disable-line no-unused-vars

// Assets
const alineadores = "/assets/alineadores.avif";
const transparentes = "/assets/transparentes2.jpg";
const seguimiento2 = "/assets/seguimiento2.jpg";
const ubicacion = "/assets/ubicacion.webp";
const unidades = "/assets/unidades.png";
const recepcion = "/assets/recepcion.webp";
const fotos = "/assets/fotos.webp";
const primera = "/assets/primera.webp";
const segunda = "/assets/segunda.webp";
const tercera = "/assets/tercera.webp";
const cuarta = "/assets/cuarta.webp";
const arquitectura = "/assets/arquitectura.png";

import TopBar from "./TopBar.jsx";
import Footer from "./Footer.jsx";
import { GALLERY_INSTAGRAM_REEL_URL, InstagramReelIframe } from "./InstagramEmbed.jsx";
import MainSiteLinks from "./MainSiteLinks.jsx";
import DoctorVideosSection from "./DoctorVideosSection.jsx";
import IteroScannerSection from "./IteroScannerSection.jsx";
import PolusWhiteningSection from "./PolusWhiteningSection.jsx";
import PatientReviewsSection from "./PatientReviewsSection.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import { navigateToLocation, scheduleScrollToHomeHash } from "../lib/home-sections.js";
import { useSiteCopy } from "./SiteCopyContext.jsx";


// =========================
// Config rápida
// =========================
const WHATSAPP_NUMBER = "523333087833";
const WA_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    "Hola 👋 me gustaría agendar una cita en Dental City."
)}`;
const WA_KIDS = "https://wa.me/523319699222";

const getWaUrl = (key, title) => {
    const base = (key === "ortopedia" || key === "limpieza-ninos") ? WA_KIDS : WA_URL;
    const msg = `Hola 👋 me gustaría agendar una cita en Dental City para ${title}.`;
    const sep = base.includes("?") ? "&" : "?";
    return `${base}${sep}text=${encodeURIComponent(msg)}`;
};

// =========================
// Helpers / Layout
// =========================
function Container({ children, className = "" }) {
    return (
        <div className={`mx-auto w-full max-w-6xl px-6 md:px-8 ${className}`}>
            {children}
        </div>
    );
}

// =========================
// Páginas (Rutas)
// =========================
function Home() {
    const { scrollYProgress } = useScroll();
    const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);
    const { t, lang } = useSiteCopy();

    useEffect(() => {
        const hash = window.location.hash;
        if (!hash) return undefined;
        scheduleScrollToHomeHash(hash);
        return undefined;
    }, []);

    return (
        <div className="min-h-screen w-full bg-[#0b1b2b] text-white">
            <TopBar bgOpacity={bgOpacity} lang={lang} />
            <LanguageSwitcher currentLang={lang} page="home" />

            {/* Secciones */}
            <Hero />
            <About />
            <Services />
            <GalleryCarousel />
            <InvisalignInteractive />
            <LocationsTabs />
            <PatientReviewsSection />
            <DoctorVideosSection className="section-elevated" withTopBorder />
            <IteroScannerSection />
            <PolusWhiteningSection className="section-elevated" />
            <MainSiteLinks variant="section" showLanguages />
            <FAQ />

            <Footer />
            <DevTests />
        </div>
    );
}

export default Home;

// =========================
// Secciones y componentes
// =========================

function Hero() {
    const { t, lang } = useSiteCopy(); // usa el namespace "home"
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
    const [openHeroCta, setOpenHeroCta] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpenHeroCta(false);
            }
        };
        if (openHeroCta) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [openHeroCta]);

    return (
        <section ref={ref} className="relative isolate overflow-hidden">
            {/* Fondo */}
            <div
                className="absolute inset-0 -z-10 bg-cover bg-center transition-all duration-[2500ms] ease-out"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1588771930290-0ef1e631679f?q=80&w=1920&auto=format&fit=crop')",
                    filter: "brightness(0.45)",
                    transform: "scale(1.05)",
                }}
            />
            <motion.div
                style={{ y }}
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1b2b]/75 via-[#0b1b2b]/45 to-[#0b1b2b]/85"
            />
            <HeroDentalBackdrop y={y} />
            <motion.div
                style={{ y }}
                className="pointer-events-none absolute inset-0 -z-[4] opacity-20"
            >
                <Noise />
            </motion.div>

            {/* Backdrop menú */}
            <AnimatePresence>
                {openHeroCta && (
                    <motion.div
                        initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        animate={{ opacity: 0.4, backdropFilter: "blur(8px)" }}
                        exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="fixed inset-0 z-10 bg-black/60"
                    />
                )}
            </AnimatePresence>

            <Container className="relative z-20 flex flex-col items-center justify-start pt-16 pb-12 text-center md:min-h-[85vh] md:justify-center md:py-32">
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display pb-2 text-[28px] font-semibold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
                >
                    <span className="golden-sweep text-shadow">
                        {t("hero.title", { defaultValue: "Elegancia que se nota al sonreír" })}
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto mt-4 max-w-2xl text-base font-light leading-relaxed text-white/90 md:mt-8 md:text-lg md:text-xl"
                >
                    {t("hero.subtitle", {
                        defaultValue:
                            "Odontología digital de vanguardia, donde la precisión se une al confort y la atención personalizada.",
                    })}
                </motion.p>

                {/* Botones — mismo ancho en móvil */}
                <div className="mt-8 flex w-full max-w-[280px] flex-col items-stretch gap-4 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-5 md:mt-12">
                    <div className="relative w-full sm:w-auto" ref={menuRef}>
                        <motion.button
                            onClick={() => setOpenHeroCta((v) => !v)}
                            className={`group flex w-full items-center justify-center rounded-full px-8 py-3.5 font-semibold text-base shadow-2xl transition-all duration-300 active:scale-[0.96] sm:w-auto ${openHeroCta
                                ? "bg-gradient-to-r from-[#e8c3a2] via-[#e4b892] to-[#d8a07b] text-[#0b1b2b] shadow-[0_8px_30px_rgba(228,184,146,0.4)]"
                                : "bg-gradient-to-r from-[#d8a07b] via-[#e4b892] to-[#d8a07b] text-[#0b1b2b] hover:shadow-[0_8px_30px_rgba(228,184,146,0.3)] hover:scale-105"
                                }`}
                            aria-haspopup="menu"
                            aria-expanded={openHeroCta}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.96 }}
                            animate={{
                                filter: openHeroCta
                                    ? "drop-shadow(0 0 20px rgba(228,184,146,0.8))"
                                    : "drop-shadow(0 0 0 rgba(0,0,0,0))",
                            }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            <span className="inline-flex items-center justify-center gap-2">
                                {t("hero.book", { defaultValue: "Agendar cita" })}
                                <motion.svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-5 w-5 shrink-0"
                                    animate={{ rotate: openHeroCta ? 180 : 0 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                >
                                    <path d="M6 9l6 6 6-6" />
                                </motion.svg>
                            </span>
                        </motion.button>

                        <AnimatePresence>
                            {openHeroCta && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                    /* Mobile: anclado al borde izquierdo del botón y ancho seguro
                                       Desktop (>=640px): vuelve a centrado y 280px */
                                    className="absolute top-[110%] left-0 translate-x-0 w-max max-w-[90vw]

                                               sm:left-1/2 sm:-translate-x-1/2 sm:w-[300px] sm:max-w-[300px]
                                               rounded-2xl border border-[#e4b89240] bg-[#11243a]/98 p-3 text-white/95 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl z-20"
                                    role="menu"
                                >
                                    <button
                                        onClick={() => {
                                            navigateToLocation("Dental City", lang);
                                            setOpenHeroCta(false);
                                        }}
                                        className="flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3.5 text-left transition-all duration-200 hover:bg-white/15 hover:translate-x-1"
                                        role="menuitem"
                                    >
                                        <span>Dental City</span>
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="h-5 w-5"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                        >
                                            <path d="M9 18l6-6-6-6" />
                                        </svg>
                                    </button>

                                    <button
                                        onClick={() => {
                                            navigateToLocation("Dental City Kids & Family", lang);
                                            setOpenHeroCta(false);
                                        }}
                                        className="mt-1 flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-left transition hover:bg-white/10"
                                        role="menuitem"
                                    >
                                        <span>Dental City Kids & Family</span>
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="h-5 w-5"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                        >
                                            <path d="M9 18l6-6-6-6" />
                                        </svg>
                                    </button>

                                    <button
                                        onClick={() => {
                                            navigateToLocation("Dental City Providencia", lang);
                                            setOpenHeroCta(false);
                                        }}
                                        className="mt-1 flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-left transition hover:bg-white/10"
                                        role="menuitem"
                                    >
                                        <span>Dental City Providencia</span>
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="h-5 w-5"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                        >
                                            <path d="M9 18l6-6-6-6" />
                                        </svg>
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <motion.a
                        href="#servicios"
                        className="group flex w-full items-center justify-center rounded-full border-2 border-white/30 bg-white/5 px-8 py-3.5 text-white/95 backdrop-blur-md font-semibold text-base transition-all duration-300 hover:bg-white/15 hover:border-white/50 hover:shadow-[0_8px_30px_rgba(255,255,255,0.1)] sm:w-auto"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                    >
                        <span className="flex items-center justify-center gap-2">
                            {t("hero.viewTreatments", { defaultValue: "Ver tratamientos" })}
                            <svg className="h-5 w-5 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </span>
                    </motion.a>
                </div>
            </Container>
        </section>
    );
}






function Noise() {
    return (
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <filter id="noiseFilter">
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.65"
                    numOctaves="2"
                    stitchTiles="stitch"
                />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" opacity=".15" />
        </svg>
    );
}

/** Capas SVG decorativas — arco dental, precisión y brillo sutil en el hero */
function HeroDentalBackdrop({ y }) {
    return (
        <motion.div
            style={{ y }}
            className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden"
            aria-hidden
        >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_42%_at_50%_48%,rgba(228,184,146,0.14),transparent_68%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(228,184,146,0.08),transparent_40%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(200,155,123,0.07),transparent_38%)]" />

            <svg
                className="hero-dental-svg absolute inset-0 h-full w-full"
                viewBox="0 0 1440 900"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <linearGradient id="heroGoldStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#c89b7b" stopOpacity="0" />
                        <stop offset="35%" stopColor="#e4b892" stopOpacity="0.55" />
                        <stop offset="65%" stopColor="#f4d3b3" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#c89b7b" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#e4b892" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#e4b892" stopOpacity="0" />
                    </radialGradient>
                </defs>

                <circle cx="720" cy="460" r="320" fill="url(#heroGlow)" className="hero-dental-arch" />

                {/* Arco superior e inferior — silueta de sonrisa / arco dental */}
                <g className="hero-dental-arch" fill="none" stroke="url(#heroGoldStroke)" strokeWidth="1.25">
                    <path d="M180 500 C360 340, 1080 340, 1260 500" />
                    <path d="M260 560 C420 640, 1020 640, 1180 560" opacity="0.55" strokeWidth="1" />
                </g>

                {/* Líneas de precisión (escáner / planeación digital) */}
                <g stroke="#e4b892" strokeWidth="0.75" opacity="0.12">
                    <line x1="0" y1="450" x2="1440" y2="450" strokeDasharray="6 14" />
                    <line x1="720" y1="0" x2="720" y2="900" strokeDasharray="6 14" />
                    <circle cx="720" cy="450" r="180" fill="none" />
                    <circle cx="720" cy="450" r="260" fill="none" opacity="0.6" />
                </g>

                {/* Dientes estilizados — contorno minimalista en esquinas */}
                <g fill="none" stroke="#e4b892" strokeWidth="1" opacity="0.1" className="hero-dental-float-slow">
                    <path d="M120 180c0-28 22-50 50-50s50 22 50 50v20c0 18-14 32-32 32h-36c-18 0-32-14-32-32v-20z" />
                    <path d="M1220 620c0-28 22-50 50-50s50 22 50 50v20c0 18-14 32-32 32h-36c-18 0-32-14-32-32v-20z" />
                </g>
                <g fill="none" stroke="#e4b892" strokeWidth="0.9" opacity="0.08" className="hero-dental-float-delayed">
                    <path d="M1280 200c0-22 18-40 40-40s40 18 40 40v16c0 14-11 26-26 26h-28c-15 0-26-12-26-26v-16z" />
                    <path d="M80 680c0-22 18-40 40-40s40 18 40 40v16c0 14-11 26-26 26h-28c-15 0-26-12-26-26v-16z" />
                </g>

                {/* Destellos puntuales */}
                <g fill="#f4d3b3" opacity="0.35" className="hero-dental-sparkle">
                    <circle cx="340" cy="320" r="1.5" />
                    <circle cx="1100" cy="280" r="1.25" />
                    <circle cx="900" cy="620" r="1.5" />
                    <circle cx="520" cy="640" r="1" />
                </g>
            </svg>

            <div className="hero-dental-shimmer absolute left-1/2 top-[46%] h-px w-[min(72vw,680px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#e4b892]/35 to-transparent" />
        </motion.div>
    );
}

function SectionHeading({ overline, title, subtitle }) {
    return (
        <div className="text-center">
            {overline && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="section-eyebrow mb-4"
                >
                    {overline}
                </motion.div>
            )}
            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display mt-2 inline-block text-3xl md:text-5xl font-semibold relative pb-1"
            >
                <span className="golden-sweep">{title}</span>
                <span className="title-underline" />
            </motion.h2>
            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mx-auto mt-8 max-w-2xl text-base md:text-lg text-white/80 leading-relaxed font-light"
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );
}



/* ======= Chip (sin cambios de UI, solo igual) ======= */
function Chip({ children }) {
    const id = useId();
    return (
        <span className="relative inline-flex h-11 w-full items-center justify-center">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 220 44" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id={`grad-${id}-bg`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#c89b7b" />
                        <stop offset="50%" stopColor="#e4b892" />
                        <stop offset="100%" stopColor="#c89b7b" />
                    </linearGradient>
                </defs>
                <rect
                    x="1" y="1"
                    width="calc(100% - 2px)" height="calc(100% - 2px)"
                    rx="12" ry="12"
                    fill="none" stroke={`url(#grad-${id}-bg)`} strokeWidth="2"
                    vectorEffect="non-scaling-stroke" pathLength="520" strokeDasharray="85 435"
                    className="chipStroke"
                />
            </svg>

            <span className="relative z-10 inline-flex h-11 w-full items-center justify-center text-center
    sm:justify-start sm:text-left rounded-[12px] bg-white/8 px-5 text-[14px] text-white/85 ring-1 ring-white/10 backdrop-blur">

                {children}
            </span>

            <div
                className="pointer-events-none absolute inset-0 z-20"
                style={{ clipPath: "inset(calc(100% - 4px) 0 0 0)", WebkitClipPath: "inset(calc(100% - 4px) 0 0 0)" }}
            >
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 220 44" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                        <linearGradient id={`grad-${id}-fg`} x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#c89b7b" />
                            <stop offset="50%" stopColor="#e4b892" />
                            <stop offset="100%" stopColor="#c89b7b" />
                        </linearGradient>
                    </defs>
                    <rect
                        x="1" y="1"
                        width="calc(100% - 2px)" height="calc(100% - 2px)"
                        rx="12" ry="12"
                        fill="none" stroke={`url(#grad-${id}-fg)`} strokeWidth="2"
                        vectorEffect="non-scaling-stroke" pathLength="520" strokeDasharray="85 435"
                        className="chipStroke"
                    />
                </svg>
            </div>

            <style>{`
        .chipStroke { animation: chipDash 6s linear infinite; }
        @keyframes chipDash { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -520; } }
      `}</style>
        </span>
    );
}

/* ======= ImageCard (igual de UI) ======= */
function ImageCard({ src, alt, label, fill = false }) {
    const [lit, setLit] = useState(false);

    const triggerGlow = () => {
        setLit(true);
        window.setTimeout(() => setLit(false), 1600);
    };

    const glowOn = lit ? "opacity-70" : "opacity-0";
    const sweepOn = lit ? "opacity-100" : "opacity-0";

    return (
        <figure
            onClick={triggerGlow}
            className={[
                "group relative cursor-default overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]",
                fill ? "h-full min-h-0 w-full" : "aspect-square",
            ].join(" ")}
        >
            <img
                src={src}
                alt={alt}
                loading="lazy"
                className={[
                    "h-full w-full object-cover transition duration-500",
                    lit ? "scale-[1.04]" : "group-hover:scale-[1.04]",
                ].join(" ")}
            />
            {label && (
                <figcaption className="pointer-events-none absolute left-1.5 top-1.5 max-w-[calc(100%-0.75rem)] rounded-full bg-black/50 px-1.5 py-0.5 text-[clamp(9px,2.35vw,11px)] leading-none text-white/95 backdrop-blur-md sm:left-2 sm:top-2 sm:px-2 sm:py-0.5 md:px-3 md:py-1 md:text-[13px] lg:text-sm">
                    <span className="block truncate whitespace-nowrap">{label}</span>
                </figcaption>
            )}
            <div
                className={[
                    "pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 group-hover:opacity-70",
                    glowOn,
                ].join(" ")}
                style={{ boxShadow: "inset 0 0 60px rgba(228,184,146,.12)" }}
            />
            <div
                className={[
                    "pointer-events-none absolute inset-0 overflow-hidden rounded-2xl transition-opacity duration-300 group-hover:opacity-100",
                    sweepOn,
                ].join(" ")}
            >
                <div className="absolute -inset-y-2 -left-1/3 h-[140%] w-1/3 rotate-12 bg-gradient-to-r from-transparent via-[#e4b89266] to-transparent animate-[sweep_1.6s_ease-out_infinite]" />
            </div>
            <style>{`
        @keyframes sweep { 0% { transform: translateX(-120%); opacity: .0; } 45% { opacity: .55; } 100% { transform: translateX(220%); opacity: 0; } }
      `}</style>
        </figure>
    );
}

/* ======= About (con i18n) ======= */
function About() {
    const { t, lang } = useSiteCopy();

    const IMAGES = [
        { src: primera, alt: t("about.img_all") },
        { src: segunda, alt: t("about.img_ortho") },
        { src: tercera, alt: t("about.img_aesthetic") },
        { src: cuarta, alt: t("about.img_scan") },
    ];

    return (
        <section id="about" className="section-elevated py-20 md:py-24">
            <Container>
                <SectionHeading
                    overline={t("about.eyebrow")}
                    title={t("about.title")}
                    subtitle={t("about.blurb")}
                />

                <div className="mt-14 grid gap-8 md:grid-cols-2 md:items-stretch">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6 md:p-8"
                    >
                        <div className="pointer-events-none absolute -inset-px rounded-3xl bg-[radial-gradient(120%_120%_at_10%_0%,rgba(228,184,146,.25),transparent)]" />
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#e4b892]/10 to-transparent rounded-full blur-3xl" />
                        <p
                            lang={lang === "es" ? "es-MX" : lang}
                            className="relative z-10 hidden hyphens-auto text-justify text-pretty text-[15px] font-light leading-relaxed text-white/90 sm:text-[16px] md:block md:leading-8"
                        >
                            {t("about.paragraph")}{" "}
                            {t("about.paragraph2", { defaultValue: "" })}
                        </p>
                        <div
                            lang={lang === "es" ? "es-MX" : lang}
                            className="relative z-10 space-y-4 text-center md:hidden"
                        >
                            <p className="hyphens-auto text-pretty text-[15px] font-light leading-relaxed text-white/90">
                                {t("about.paragraph")}
                            </p>
                            <p className="hyphens-auto text-pretty text-[15px] font-light leading-relaxed text-white/90">
                                {t("about.paragraph2", { defaultValue: "" })}
                            </p>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <Chip>{t("about.chip_diag3d")}</Chip>
                            <Chip>{t("about.chip_lab")}</Chip>
                            <Chip>{t("about.chip_invisible")}</Chip>
                            <Chip>{t("about.chip_aesthetic")}</Chip>
                        </div>
                        <div className="my-6 h-[2px] w-full overflow-hidden rounded bg-white/10">
                            <div className="h-full w-full animate-[shine_3.6s_linear_infinite] bg-gradient-to-r from-transparent via-[#e4b892] to-transparent" />
                        </div>
                        <div className="relative mt-4">
                            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#d8a07b33] to-transparent blur-lg" />
                            <img
                                src={arquitectura}
                                alt={t("about.arch_alt")}
                                className="relative mx-auto block h-40 w-full max-w-[720px] object-contain md:h-48"
                                loading="lazy"
                            />
                            <div className="mt-3 h-[2px] w-full bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b] opacity-80" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="glass-card relative flex min-h-full flex-col rounded-3xl p-3 sm:p-4 md:p-5"
                    >
                        <div className="relative aspect-square w-full md:aspect-auto md:min-h-0 md:flex-1">
                            <div className="absolute inset-0 grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5 sm:gap-2 md:gap-3">
                                {IMAGES.map((img, i) => (
                                    <ImageCard key={i} fill src={img.src} alt={img.alt} label={img.alt} />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}




function Services() {
    const { t, lang } = useSiteCopy();
    const all = useMemo(
        () => [
            { key: "implantes", title: t("services.items.implantes.title"), desc: t("services.items.implantes.desc") },
            { key: "limpieza", title: t("services.items.limpieza.title"), desc: t("services.items.limpieza.desc") },
            { key: "coronas", title: t("services.items.coronas.title"), desc: t("services.items.coronas.desc") },
            { key: "resinas", title: t("services.items.resinas.title"), desc: t("services.items.resinas.desc") },
            { key: "maxilofacial", title: t("services.items.maxilofacial.title"), desc: t("services.items.maxilofacial.desc") },
            { key: "endodoncia", title: t("services.items.endodoncia.title"), desc: t("services.items.endodoncia.desc") },
            { key: "periodoncia", title: t("services.items.periodoncia.title"), desc: t("services.items.periodoncia.desc") },
            { key: "guarda-oclusal", title: t("services.items.guarda_oclusal.title"), desc: t("services.items.guarda_oclusal.desc") },
            { key: "puentes", title: t("services.items.puentes.title"), desc: t("services.items.puentes.desc") },
            { key: "alineadores", title: t("services.items.alineadores.title"), desc: t("services.items.alineadores.desc") },
            { key: "invisalign", title: t("services.items.invisalign.title"), desc: t("services.items.invisalign.desc") },
            { key: "brackets", title: t("services.items.brackets.title"), desc: t("services.items.brackets.desc") },
            { key: "blanqueamientos", title: t("services.items.blanqueamientos.title"), desc: t("services.items.blanqueamientos.desc") },
            { key: "carillas", title: t("services.items.carillas.title"), desc: t("services.items.carillas.desc") },
            { key: "limpieza-ninos", title: t("services.items.limpieza_ninos.title"), desc: t("services.items.limpieza_ninos.desc") },
            { key: "selladores", title: t("services.items.selladores.title"), desc: t("services.items.selladores.desc") },
            { key: "extracciones", title: t("services.items.extracciones.title"), desc: t("services.items.extracciones.desc") },
            { key: "ortopedia", title: t("services.items.ortopedia.title"), desc: t("services.items.ortopedia.desc") },
            { key: "armonizacion-facial", title: t("services.items.armonizacion_facial.title"), desc: t("services.items.armonizacion_facial.desc") },
            { key: "diseno-sonrisa", title: t("services.items.diseno_sonrisa.title"), desc: t("services.items.diseno_sonrisa.desc") },
            { key: "odontologia-biologica", title: t("services.items.odontologia_biologica.title"), desc: t("services.items.odontologia_biologica.desc") },
            { key: "tomografia-dental", title: t("services.items.tomografia_dental.title"), desc: t("services.items.tomografia_dental.desc") },
            { key: "radiografia-dental", title: t("services.items.radiografia_dental.title"), desc: t("services.items.radiografia_dental.desc") },
            { key: "escaneo-intraoral", title: t("services.items.escaneo_intraoral.title"), desc: t("services.items.escaneo_intraoral.desc") },
        ],
        [t]
    );


    const [query, setQuery] = useState("");
    const filtered = all.filter((s) =>
        s.title.toLowerCase().includes(query.toLowerCase().trim())
    );

    useEffect(() => {
        console.assert(all.some((s) => s.key === "invisalign"), "Test: existe servicio Invisalign");
    }, [all]);

    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(null);
    const openInfo = (service) => { setActive(service); setOpen(true); };
    const closeInfo = () => setOpen(false);

    // --- Solo móvil: paginar de 3 en 3 ---
    const PAGE_SIZE_MOBILE = 3;
    const [mPage, setMPage] = useState(0);
    const totalPagesMobile = Math.ceil(filtered.length / PAGE_SIZE_MOBILE);
    const pageItemsMobile = filtered.slice(mPage * PAGE_SIZE_MOBILE, mPage * PAGE_SIZE_MOBILE + PAGE_SIZE_MOBILE);

    const scrollToMobileTreatmentCards = useCallback(() => {
        const el = document.getElementById("servicios-cards-mobile");
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY - 112;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }, []);

    const nextPageMobile = () => {
        setMPage((p) => Math.min(p + 1, totalPagesMobile - 1));
        requestAnimationFrame(scrollToMobileTreatmentCards);
    };
    const prevPageMobile = () => {
        setMPage((p) => Math.max(p - 1, 0));
        requestAnimationFrame(scrollToMobileTreatmentCards);
    };

    // --- Desktop/Tablet NUEVO: máximo 8 por página ---
    const PAGE_SIZE_DESKTOP = 8;
    const [dPage, setDPage] = useState(0);
    const totalPagesDesktop = Math.ceil(filtered.length / PAGE_SIZE_DESKTOP);
    const pageItemsDesktop = filtered.slice(dPage * PAGE_SIZE_DESKTOP, dPage * PAGE_SIZE_DESKTOP + PAGE_SIZE_DESKTOP);
    const nextPageDesktop = () => setDPage((p) => Math.min(p + 1, totalPagesDesktop - 1));
    const prevPageDesktop = () => setDPage((p) => Math.max(p - 1, 0));

    return (
        <section id="servicios" className="section-elevated py-24 md:py-28 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(228,184,146,0.06),transparent)]" />
            <Container className="relative z-10">
                <SectionHeading
                    overline={t("services.eyebrow")}
                    title={t("services.title")}
                    subtitle={t("services.blurb")}
                />

                <div id="servicios-busqueda" className="mt-10 flex justify-center scroll-mt-[112px]">
                    <div className="relative w-full max-w-lg">
                        <input
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                setMPage(0);
                                setDPage(0);
                            }}
                            placeholder={t("services.searchPlaceholder")}
                            className="w-full rounded-full border border-white/15 bg-[#0b1b2b]/50 px-5 py-3 pl-11 text-sm text-white outline-none placeholder:text-white/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] focus:border-[#e4b892]/50 focus:ring-2 focus:ring-[#e4b892]/20"
                        />
                        <svg
                            viewBox="0 0 24 24"
                            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                            fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                        >
                            <circle cx="11" cy="11" r="7" />
                            <path d="M21 21l-3.6-3.6" />
                        </svg>
                        <div className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-40 [mask-image:radial-gradient(60%_60%_at_30%_40%,black,transparent)]">
                            <div className="h-full w-full animate-[shimmer_6s_linear_infinite] rounded-full bg-gradient-to-r from-transparent via-[#e4b89233] to-transparent" />
                        </div>
                    </div>
                </div>

                {/* Desktop/Tablet: grid con tarjetas del mismo alto y paginación (8 por página) */}
                <div className="mt-8 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch">
                    {pageItemsDesktop.map((s, i) => (
                        <ServiceCard
                            key={s.key}
                            index={i}
                            title={s.title}
                            desc={s.desc}
                            waUrl={getWaUrl(s.key, s.title)}   // ← usa Kids o Principal
                            onInfo={() => openInfo(s)}
                        />
                    ))}
                </div>

                {/* Paginador Desktop/Tablet */}
                {totalPagesDesktop > 1 && (
                    <div className="mt-4 hidden sm:flex items-center justify-between">
                        <button
                            onClick={prevPageDesktop}
                            disabled={dPage === 0}
                            className="rounded-full border border-[#e4b89255] bg-white/5 px-4 py-2 text-sm text-white/85 disabled:opacity-40 disabled:cursor-not-allowed transition hover:bg-white/10"
                        >
                            {t("services.prev")}
                        </button>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#e4b89255] bg-white/5 px-3 py-1">
                            <span className="text-xs text-[#e4b892]">{t("services.pageLabel")}</span>
                            <span className="text-sm text-white/90">{dPage + 1}</span>
                            <span className="text-white/60 text-sm">/</span>
                            <span className="text-sm text-white/80">{totalPagesDesktop}</span>
                        </div>
                        <button
                            onClick={nextPageDesktop}
                            disabled={dPage >= totalPagesDesktop - 1}
                            className="rounded-full border border-[#e4b89255] bg-[#d8a07b] px-4 py-2 text-sm font-semibold text-[#0b1b2b] disabled:opacity-40 disabled:cursor-not-allowed transition hover:brightness-110"
                        >
                            {t("services.next")}
                        </button>
                    </div>
                )}

                {/* Móvil: 3 por página */}
                <div id="servicios-cards-mobile" className="mt-8 grid gap-6 scroll-mt-[112px] sm:hidden">
                    {pageItemsMobile.map((s, i) => (
                        <ServiceCard
                            key={s.key}
                            index={i}
                            title={s.title}
                            desc={s.desc}
                            waUrl={getWaUrl(s.key, s.title)}   // ← usa Kids o Principal
                            onInfo={() => openInfo(s)}
                        />
                    ))}

                    {totalPagesMobile > 1 && (
                        <div className="mt-2 flex items-center justify-between">
                            <button
                                onClick={prevPageMobile}
                                disabled={mPage === 0}
                                className="rounded-full border border-[#e4b89255] bg-white/5 px-4 py-2 text-sm text-white/85 disabled:opacity-40 disabled:cursor-not-allowed transition hover:bg-white/10"
                            >
                                {t("services.prev")}
                            </button>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#e4b89255] bg-white/5 px-3 py-1">
                                <span className="text-xs text-[#e4b892]">{t("services.pageLabel")}</span>
                                <span className="text-sm text-white/90">{mPage + 1}</span>
                                <span className="text-white/60 text-sm">/</span>
                                <span className="text-sm text-white/80">{totalPagesMobile}</span>
                            </div>
                            <button
                                onClick={nextPageMobile}
                                disabled={mPage >= totalPagesMobile - 1}
                                className="rounded-full border border-[#e4b89255] bg-[#d8a07b] px-4 py-2 text-sm font-semibold text-[#0b1b2b] disabled:opacity-40 disabled:cursor-not-allowed transition hover:brightness-110"
                            >
                                {t("services.next")}
                            </button>
                        </div>
                    )}
                </div>
            </Container>

            {/* Pasa el servicio activo al modal; dentro elegiremos el WhatsApp correcto */}
            <InfoModal open={open} onClose={closeInfo} service={active} />
        </section>
    );
}


function ServiceCard({ title, desc, index, onInfo, waUrl }) {
    const { t, lang } = useSiteCopy();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="group relative h-full"
        >
            <div className="dc-service-card group/card relative flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5">
                <span className="pointer-events-none absolute right-4 top-4 h-2 w-2 rounded-full bg-[#e4b892] opacity-70 shadow-[0_0_8px_rgba(228,184,146,0.5)]" />
                <h3 className="font-display pr-6 text-lg font-semibold tracking-tight">
                    <span className="golden-sweep">{title}</span>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-white/70 font-light">{desc}</p>

                <div className="mt-5 flex items-center justify-between gap-3">
                    <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d8a07b] via-[#e4b892] to-[#d8a07b] px-4 py-2 text-xs font-bold text-[#0b1b2b] shadow-[0_4px_14px_rgba(228,184,146,0.25)] transition hover:brightness-110"
                    >
                        {t("services2.btn_schedule", { defaultValue: "Agendar" })}
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                    </a>

                    <button
                        onClick={onInfo}
                        className="rounded-full border border-white/25 bg-transparent px-4 py-2 text-xs font-medium text-white/85 transition hover:border-[#e4b892]/50 hover:bg-white/8 hover:text-white"
                    >
                        {t("services2.btn_moreInfo", { defaultValue: "Más info" })}
                    </button>
                </div>
            </div>
        </motion.div>
    );
}


function serviceBulletEmoji(text, index) {
    const lower = String(text).toLowerCase();
    if (/tiempo|time|minuto|min\b|cita|hour|heure|zeit|時間|시간/.test(lower)) return "⏱️";
    if (/precio|price|\$|mxn|cost|coût|preis|価格|가격|€/.test(lower)) return "💵";
    if (index === 0) return "💡";
    if (index === 1) return "⏱️";
    return "💵";
}

function InfoModal({ open, onClose, service }) {
    const { t, lang } = useSiteCopy();

    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = prev; };
    }, [open]);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose?.();
        if (open) window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    const visible = open && Boolean(service);
    const waForThisService = visible ? getWaUrl(service.key, service.title) : "";

    // --- Textos por servicio desde i18n ---
    const baseKey = visible ? `serviceModal.byService.${service.key}` : "";
    const subtitle = visible
        ? t(`${baseKey}.subtitle`, { defaultValue: "" }) ||
          t("serviceModal.byService.default.subtitle",
              { defaultValue: "Atención personalizada según tu diagnóstico." })
        : "";

    const bullets = !visible
        ? []
        : t(`${baseKey}.bullets`, { returnObjects: true, defaultValue: [] })?.length
            ? t(`${baseKey}.bullets`, { returnObjects: true })
            : t("serviceModal.byService.default.bullets", {
                returnObjects: true,
                defaultValue: [
                    "Evaluación clínica y plan a medida.",
                    "Tiempo estimado: variable.",
                    "Precio estimado: a cotizar tras valoración.",
                ],
            });

    return (
        <AnimatePresence>
            {visible && (
            <motion.div
                key="service-info-modal"
                role="dialog"
                aria-modal="true"
                aria-label={service.title}
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[90] grid cursor-pointer place-items-center bg-black/60 p-4"
            >
                <motion.div
                    onClick={(e) => e.stopPropagation()}
                    initial={{ y: 16, opacity: 0, scale: 0.98 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 10, opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="relative w-full max-w-2xl cursor-default overflow-hidden rounded-[22px] border border-[#e4b892]/45 bg-[#0f2237] text-white shadow-[0_24px_80px_rgba(0,0,0,0.55)] ring-1 ring-[#e4b892]/20"
                >
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e4b892] to-transparent opacity-90" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#e4b892] to-transparent opacity-90" />
                    <div className="pointer-events-none absolute inset-y-4 left-0 w-[2px] bg-gradient-to-b from-transparent via-[#e4b892]/50 to-transparent" />
                    <div className="pointer-events-none absolute inset-y-4 right-0 w-[2px] bg-gradient-to-b from-transparent via-[#e4b892]/50 to-transparent" />

                    <span className="pointer-events-none absolute left-4 top-4 h-[12px] w-[2px] rounded bg-[#e4b892]/70" />
                    <span className="pointer-events-none absolute left-4 top-4 h-[2px] w-[12px] rounded bg-[#e4b892]/70" />
                    <span className="pointer-events-none absolute right-4 top-4 h-[12px] w-[2px] rounded bg-[#e4b892]/70" />
                    <span className="pointer-events-none absolute right-4 top-4 h-[2px] w-[12px] rounded bg-[#e4b892]/70" />
                    <span className="pointer-events-none absolute bottom-4 left-4 h-[12px] w-[2px] rounded bg-[#e4b892]/70" />
                    <span className="pointer-events-none absolute bottom-4 left-4 h-[2px] w-[12px] rounded bg-[#e4b892]/70" />
                    <span className="pointer-events-none absolute bottom-4 right-4 h-[12px] w-[2px] rounded bg-[#e4b892]/70" />
                    <span className="pointer-events-none absolute bottom-4 right-4 h-[2px] w-[12px] rounded bg-[#e4b892]/70" />

                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4b892]/35 bg-[#0b1b2b]/60 text-white/80 transition hover:border-[#e4b892]/60 hover:bg-white/10"
                        aria-label={t("serviceModal.close", { defaultValue: "Cerrar" })}
                        title={t("serviceModal.close", { defaultValue: "Cerrar" })}
                    >
                        ✕
                    </button>

                    <div className="px-6 pt-9 text-center sm:px-10 sm:pt-10">
                        <div className="section-eyebrow text-[#e4b892]">
                            {t("serviceModal.eyebrow", { defaultValue: "SERVICIO" })}
                        </div>
                        <h3 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                            {service.title}
                        </h3>
                        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                            {subtitle}
                        </p>
                    </div>

                    <div className="mx-6 mt-6 h-px bg-gradient-to-r from-transparent via-[#e4b892]/40 to-transparent sm:mx-10" />

                    <div className="px-6 py-6 sm:px-10">
                        <ul className="mx-auto grid max-w-xl gap-4 text-[15px] text-white/90 sm:text-[16px]">
                            {bullets.map((b, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-4 rounded-xl border border-[#e4b892]/15 bg-white/[0.03] px-4 py-3.5"
                                >
                                    <span
                                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e4b892]/20 text-xl ring-1 ring-[#e4b892]/30"
                                        aria-hidden
                                    >
                                        {serviceBulletEmoji(b, i)}
                                    </span>
                                    <span className="pt-1.5 leading-relaxed">{b}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mx-6 h-px bg-gradient-to-r from-transparent via-[#e4b892]/40 to-transparent sm:mx-10" />

                    <div className="px-6 pb-9 pt-7 sm:px-10">
                        <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
                            <a
                                href={waForThisService}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d8a07b] via-[#e4b892] to-[#d8a07b] px-7 text-[15px] font-semibold text-[#0b1b2b] shadow-[0_8px_24px_rgba(216,160,123,.3)] transition hover:brightness-110"
                            >
                                {t("serviceModal.cta_whatsapp", { defaultValue: "Agendar por WhatsApp" })}
                                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M13 5l7 7-7 7" />
                                </svg>
                            </a>

                            <a
                                href={`/tratamientos/${service.key}`}
                                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#e4b892]/40 bg-transparent px-7 text-[15px] font-medium text-white/90 transition hover:border-[#e4b892]/70 hover:bg-[#e4b892]/10"
                            >
                                {t("serviceModal.cta_fullInfo", { defaultValue: "Info completa" })}
                                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M13 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
            )}
        </AnimatePresence>
    );
}




function GalleryCarousel() {
    const { t } = useSiteCopy();

    const SLIDES = useMemo(
        () => [
            { type: "image", src: ubicacion, title: t("gallery.items.ubicacion.title"), subtitle: t("gallery.items.ubicacion.subtitle") },
            { type: "image", src: unidades, title: t("gallery.items.unidades.title"), subtitle: t("gallery.items.unidades.subtitle") },
            { type: "image", src: recepcion, title: t("gallery.items.recepcion.title"), subtitle: t("gallery.items.recepcion.subtitle") },
            { type: "image", src: fotos, title: t("gallery.items.detalles.title"), subtitle: t("gallery.items.detalles.subtitle") },
            {
                type: "reel",
                thumb: recepcion,
                title: t("gallery.items.reel.title", { defaultValue: "Recorrido en video" }),
                subtitle: t("gallery.items.reel.subtitle", { defaultValue: "Nuestras instalaciones en Instagram" }),
            },
        ],
        [t]
    );

    const SLIDE_COUNT = SLIDES.length;
    const SLIDE_DURATION_MS = 7500;

    const [i, setI] = useState(0);
    const [hover, setHover] = useState(false);
    const [inView, setInView] = useState(false);
    const [progressKey, setProgressKey] = useState(0);
    const timerRef = useRef(null);
    const sectionRef = useRef(null);
    const touchRef = useRef({ x: 0, y: 0, t: 0 });

    const bumpSlide = useCallback((nextIndex) => {
        setI(nextIndex);
        setProgressKey((k) => k + 1);
    }, []);

    const next = useCallback(() => {
        setI((p) => (p + 1) % SLIDE_COUNT);
        setProgressKey((k) => k + 1);
    }, [SLIDE_COUNT]);

    const prev = useCallback(() => {
        setI((p) => (p - 1 + SLIDE_COUNT) % SLIDE_COUNT);
        setProgressKey((k) => k + 1);
    }, [SLIDE_COUNT]);

    const goTo = useCallback(
        (idx) => {
            if (idx === i) {
                setProgressKey((k) => k + 1);
                return;
            }
            bumpSlide(idx);
        },
        [i, bumpSlide]
    );

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return undefined;

        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.35, rootMargin: "0px 0px -8% 0px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (inView) setProgressKey((k) => k + 1);
    }, [inView]);

    useEffect(() => {
        if (!inView || hover || SLIDES[i]?.type === "reel") return undefined;
        timerRef.current = setInterval(() => {
            setI((p) => (p + 1) % SLIDE_COUNT);
            setProgressKey((k) => k + 1);
        }, SLIDE_DURATION_MS);
        return () => clearInterval(timerRef.current);
    }, [inView, hover, i, SLIDE_COUNT, SLIDES]);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [next, prev]);

    const onTouchStart = (e) => {
        const t0 = e.touches[0];
        touchRef.current = { x: t0.clientX, y: t0.clientY, t: Date.now() };
    };
    const onTouchEnd = (e) => {
        const dx = (e.changedTouches[0].clientX - touchRef.current.x) || 0;
        const dt = Date.now() - touchRef.current.t;
        if (dt < 600 && Math.abs(dx) > 40) (dx < 0 ? next() : prev());
    };

    const active = SLIDES[i];
    const isReel = active.type === "reel";
    const pauseProgress = hover || isReel || !inView;

    return (
        <section id="galeria" ref={sectionRef} className="section-dark py-20 md:py-24">
            <Container>
                <SectionHeading overline={t("gallery.eyebrow")} title={t("gallery.title")} />

                <div id="galeria-showcase" className="mt-10 scroll-mt-[112px]">
                <div
                    id="galeria-carousel"
                    className="relative overflow-hidden rounded-3xl border border-[#e4b892]/25 bg-white/5 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,.4)]"
                    onMouseEnter={() => setHover(true)}
                    onMouseLeave={() => setHover(false)}
                >
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b] opacity-80" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b] opacity-80" />

                    <div
                        className={[
                            "relative w-full select-none",
                            isReel
                                ? "aspect-[16/9] max-md:aspect-auto max-md:h-[min(460px,70vh)]"
                                : "aspect-[16/9]",
                        ].join(" ")}
                        onTouchStart={onTouchStart}
                        onTouchEnd={onTouchEnd}
                    >
                        <AnimatePresence initial={false} mode="wait">
                            {isReel ? (
                                <motion.div
                                    key={`reel-${i}`}
                                    className="absolute inset-0 flex items-center justify-center bg-[#0b1b2b] p-3 max-md:px-4 max-md:py-10 sm:p-6"
                                    initial={{ opacity: 0, scale: 1.02 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.01 }}
                                    transition={{ duration: 0.9, ease: "easeOut" }}
                                >
                                    <InstagramReelIframe
                                        postUrl={GALLERY_INSTAGRAM_REEL_URL}
                                        title={active.title}
                                        className="dc-gallery-reel-iframe pointer-events-auto"
                                    />
                                    <a
                                        href={GALLERY_INSTAGRAM_REEL_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="absolute bottom-20 right-4 z-10 rounded-full border border-[#e4b892]/40 bg-black/50 px-3 py-1.5 text-xs font-medium text-[#e4b892] backdrop-blur transition hover:bg-black/65 max-md:bottom-3 max-md:left-1/2 max-md:right-auto max-md:-translate-x-1/2 sm:bottom-24"
                                    >
                                        Abrir en Instagram
                                    </a>
                                </motion.div>
                            ) : (
                                <motion.img
                                    key={`img-${i}`}
                                    src={active.src}
                                    alt={active.title}
                                    className="absolute inset-0 h-full w-full object-cover"
                                    initial={{ opacity: 0, scale: 1.03, x: 8 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 1.01, x: -8 }}
                                    transition={{ duration: 0.9, ease: "easeOut" }}
                                />
                            )}
                        </AnimatePresence>

                        {/* Overlays para legibilidad (fotos; reel usa fondo sólido) */}
                        {!isReel && (
                            <>
                                <div className="pointer-events-none absolute inset-0 hidden sm:block bg-gradient-to-t from-[#0b1b2b]/55 via-transparent to-transparent" />
                                <div className="pointer-events-none absolute inset-0 sm:hidden bg-gradient-to-b from-[#0b1b2b]/55 via-transparent to-transparent" />
                                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,27,43,.18),transparent_60%)]" />
                            </>
                        )}

                        {/* CAPTION */}
                        {/* Móvil: brand + título arriba; subtítulo abajo. Desktop: todo abajo como antes */}
                        {/* Top caption (mobile only; oculto en reel para no tapar el video) */}
                        {!isReel && (
                        <div className="absolute left-0 right-0 top-0 p-4 sm:hidden">
                            <div className="text-xs tracking-[.35em] text-white/60">{t("gallery.brand")}</div>
                            <h3 className="mt-1 text-2xl font-semibold text-white/95">{active.title}</h3>
                        </div>
                        )}

                        {/* Desktop caption (unchanged) */}
                        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 hidden sm:block">
                            <div className="flex items-end justify-between">
                                <div>
                                    <div className="text-xs tracking-[.35em] text-white/60">{t("gallery.brand")}</div>
                                    <h3 className="mt-1 text-2xl md:text-3xl font-semibold text-white/95">{active.title}</h3>
                                    <p className="text-white/75 text-sm md:text-[15px]">{active.subtitle}</p>
                                </div>
                                <div className="ml-4 hidden sm:flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-white/80 backdrop-blur">
                                    <span className="text-[#e4b892]">{String(i + 1).padStart(2, "0")}</span>
                                    <span className="opacity-50">/</span>
                                    <span className="opacity-80">{String(SLIDE_COUNT).padStart(2, "0")}</span>
                                </div>
                            </div>

                            <div className="mt-3 h-[3px] w-full rounded bg-white/15 overflow-hidden">
                                <motion.div
                                    key={`progress-desktop-${progressKey}${pauseProgress ? "-pause" : ""}`}
                                    className="h-full bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b]"
                                    initial={{ width: "0%" }}
                                    animate={{ width: pauseProgress ? "0%" : "100%" }}
                                    transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                                />
                            </div>
                        </div>

                        {/* Bottom subtitle (mobile only; oculto en reel) */}
                        {!isReel && (
                        <div className="absolute left-0 right-0 bottom-0 p-4 sm:hidden">
                            <p className="text-white/80 text-sm">{active.subtitle}</p>

                            {/* Línea dorada de progreso (móvil, debajo del subtítulo) */}
                            <div className="mt-2 h-[3px] w-full rounded bg-white/15 overflow-hidden">
                                <motion.div
                                    key={`progress-mobile-${progressKey}${pauseProgress ? "-pause" : ""}`}
                                    className="h-full bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b]"
                                    initial={{ width: "0%" }}
                                    animate={{ width: pauseProgress ? "0%" : "100%" }}
                                    transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                                />
                            </div>
                        </div>
                        )}


                        {/* Arrows (iguales) */}
                        <button
                            aria-label={t("gallery.prev")}
                            onClick={prev}
                            className="group absolute left-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-black/30 text-white/90 backdrop-blur border border-white/15 hover:bg-black/40 transition"
                        >
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 19l-7-7 7-7" />
                            </svg>
                            <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-[#e4b89266] opacity-0 group-hover:opacity-100 transition" />
                        </button>
                        <button
                            aria-label={t("gallery.next")}
                            onClick={next}
                            className="group absolute right-3 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-black/30 text-white/90 backdrop-blur border border-white/15 hover:bg-black/40 transition"
                        >
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                            <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-[#e4b89266] opacity-0 group-hover:opacity-100 transition" />
                        </button>
                    </div>
                </div>

                {/* THUMBS: una sola fila en móvil (más pequeñas) */}
                <div className="mt-5 flex items-center justify-center gap-2 flex-nowrap sm:flex-wrap">
                    {SLIDES.map((slide, idx) => (
                        <button
                            key={idx}
                            onClick={() => goTo(idx)}
                            className={`thumb chic relative overflow-hidden rounded-xl border ${idx === i ? "border-[#e4b89299]" : "border-white/15"} bg-white/5 hover:bg-white/10 transition`}
                            title={slide.title}
                        >
                            {slide.type === "reel" ? (
                                <>
                                    <img
                                        src={slide.thumb}
                                        alt=""
                                        className="h-12 w-16 sm:h-14 sm:w-20 md:h-[68px] md:w-[96px] object-cover opacity-80"
                                        loading="lazy"
                                    />
                                    <span className="absolute inset-0 grid place-items-center bg-black/35">
                                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d8a07b]/90 text-[#0b1b2b] shadow-md">
                                            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden>
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </span>
                                    </span>
                                </>
                            ) : (
                                <img
                                    src={slide.src}
                                    alt={slide.title}
                                    className="h-12 w-16 sm:h-14 sm:w-20 md:h-[68px] md:w-[96px] object-cover"
                                    loading="lazy"
                                />
                            )}
                            {idx === i && <span className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-[#e4b892]/70" />}
                            <span className="tooltip absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-2.5 py-1 text-xs text-white/90 opacity-0 transition pointer-events-none">
                                {slide.title}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="mt-4 flex justify-center gap-2">
                    {SLIDES.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => goTo(idx)}
                            className={`h-1.5 w-6 rounded-full transition ${idx === i ? "bg-[#e4b892]" : "bg-white/30 hover:bg-white/50"}`}
                            aria-label={t("gallery.goToPhoto", { n: idx + 1 })}
                        />
                    ))}
                </div>
                </div>
            </Container>
        </section>
    );
}




function InvisalignInteractive() {
    const { t, lang } = useSiteCopy();

    const slides = useMemo(
        () => [
            {
                overline: t("invis.slides.slide1.overline"),
                title: t("invis.slides.slide1.title"),
                subLeft: t("invis.slides.slide1.subLeft"),
                strongRight: t("invis.slides.slide1.strongRight"),
                textRight: t("invis.slides.slide1.textRight"),
                img: alineadores,
            },
            {
                overline: t("invis.slides.slide2.overline"),
                title: t("invis.slides.slide2.title"),
                subLeft: t("invis.slides.slide2.subLeft"),
                strongRight: t("invis.slides.slide2.strongRight"),
                textRight: t("invis.slides.slide2.textRight"),
                img: seguimiento2,
            },
            {
                overline: t("invis.slides.slide3.overline"),
                title: t("invis.slides.slide3.title"),
                subLeft: t("invis.slides.slide3.subLeft"),
                strongRight: t("invis.slides.slide3.strongRight"),
                textRight: t("invis.slides.slide3.textRight"),
                img: transparentes,
            },
        ],
        [t]
    );

    const [idx, setIdx] = useState(0);
    const [open, setOpen] = useState(false);

    const s = slides[idx];
    const next = () => setIdx((i) => (i + 1) % slides.length);
    const prev = () => setIdx((i) => (i - 1 + slides.length) % slides.length);

    const waHref = getWaUrl(
        "invisalign",
        t("services.items.invisalign.title", { defaultValue: "Invisalign" })
    );

    useEffect(() => {
        const onKey = (e) => {
            if (open && e.key === "Escape") return setOpen(false);
            if (!open && (e.key === "ArrowRight" || e.key === "Right")) next();
            if (!open && (e.key === "ArrowLeft" || e.key === "Left")) prev();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <section className="section-elevated relative overflow-hidden py-8 sm:py-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(228,184,146,0.1),transparent_65%)]" />
            <div className="relative mx-auto max-w-6xl px-3 sm:px-4">
                {/* Slide container */}
                <div className="relative isolate min-h-[440px] overflow-hidden rounded-2xl border border-[#e4b892]/25 shadow-[0_20px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/10 sm:min-h-[500px]">
                    <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[2px] bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b] opacity-80" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[2px] bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b] opacity-80" />
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={idx}
                            src={s.img}
                            alt={s.title}
                            initial={{ scale: 1.03, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 1.02, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="absolute inset-0 h-full w-full object-cover object-[30%_center]"
                        />
                    </AnimatePresence>

                    {/* overlays */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b2b]/75 via-[#0b1b2b]/20 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-l from-[#0b1b2b]/50 to-transparent" />

                    {/* main content */}
                    <div className="relative z-10 grid h-full grid-rows-[1fr]">
                        <div className="grid h-full items-center gap-4 p-4 sm:p-6 lg:grid-cols-[1fr_1fr]">
                            {/* left column */}
                            <div className="max-w-xl text-white">
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] tracking-[.35em] text-[#f1caa6] backdrop-blur-md">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#f1caa6]" />
                                    {s.overline}
                                </div>

                                {/* ↓ móvil: fuente un poco más chica y SIN nowrap; desktop igual */}
                                <h2 className="font-display mt-3 mb-2 inline-block text-[26px] sm:text-[34px] md:text-5xl font-semibold leading-tight relative whitespace-normal sm:whitespace-nowrap pb-2">
                                    <span className="golden-sweep">{s.title}</span>
                                    <span className="title-underline" />
                                </h2>

                                <p className="mt-5 md:mt-6 text-[15px] leading-7 text-white/90">
                                    {s.subLeft}
                                </p>

                                {/* buttons */}
                                {/* ↓ móvil: ancho total y botones 50/50; desktop como estaba */}
                                <div className="mt-4 w-full sm:w-[430px] max-w-[calc(100vw-2rem)] mx-auto sm:mx-0">
                                    <div className="flex items-center justify-between gap-2 sm:gap-3">
                                        <a
                                            href={waHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 sm:w-[210px] rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#0b1b2b] shadow-sm transition hover:brightness-95"
                                        >
                                            {t("invis.cta_whatsapp")}
                                        </a>
                                        <button
                                            onClick={() => setOpen(true)}
                                            className="flex-1 sm:w-[210px] rounded-full border border-white/40 bg-white/10 px-4 py-2.5 text-center text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                                        >
                                            {t("invis.cta_demo")}
                                        </button>
                                    </div>

                                </div>
                            </div>

                            <div className="max-w-sm justify-self-end text-white" />
                        </div>
                    </div>

                    {/* bottom card */}
                    {/* ↓ móvil: usar left & right para que no se corte; desktop igual */}
                    <div className="pointer-events-auto absolute z-20 bottom-4 left-3 right-3 sm:left-6 sm:right-auto">
                        <div className="w-full max-w-[calc(100vw-2rem)] rounded-xl border border-[#e4b892]/35 bg-[#0f2237]/88 px-4 py-3 text-center text-[14px] font-medium text-white/90 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md sm:w-[430px]">
                            <span className="font-semibold italic text-[#e4b892] underline decoration-[#e4b892]/40 underline-offset-[6px]">
                                {s.strongRight}
                            </span>{" "}
                            {s.textRight}
                        </div>
                    </div>
                </div>

                {/* controls */}
                <div className="mt-1.5 flex items-center justify-center gap-4">
                    <button
                        aria-label={t("invis.controls.prev")}
                        onClick={prev}
                        className="rounded-full p-1.5 outline-none transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#e4b892]"
                    >
                        <Arrow />
                    </button>

                    <div className="flex items-center justify-center gap-3">
                        {slides.map((_, i) => {
                            const active = i === idx;
                            return (
                                <button
                                    key={i}
                                    aria-label={t("invis.controls.goTo", { n: i + 1 })}
                                    onClick={() => setIdx(i)}
                                    className={[
                                        "relative inline-flex items-center justify-center rounded-full transition",
                                        active
                                            ? "h-2.5 w-8 bg-[#e4b892]"
                                            : "h-2.5 w-5 bg-white/25 hover:bg-white/45",
                                    ].join(" ")}
                                >
                                    {active && (
                                        <span className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#e4b892]/40" />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    <button
                        aria-label={t("invis.controls.next")}
                        onClick={next}
                        className="rotate-180 rounded-full p-1.5 outline-none transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#e4b892]"
                    >
                        <Arrow />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.button
                        type="button"
                        aria-label={t("invis.controls.close")}
                        onClick={() => setOpen(false)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
                    >
                        <motion.div
                            onClick={(e) => e.stopPropagation()}
                            initial={{ y: 14, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 10, opacity: 0 }}
                            className="w-full max-w-3xl overflow-hidden rounded-xl bg-white text-[#0b1b2b] shadow-2xl"
                        >
                            <div className="aspect-video bg-[#0b1b2b]/5">
                                <iframe
                                    className="h-full w-full"
                                    src="https://www.youtube.com/embed/p_q0G4GhMnI?rel=0"
                                    title={t("invis.iframeTitle")}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>
                            <div className="flex items-center justify-between p-3">
                                <div>
                                    <h4 className="text-base font-semibold">
                                        {t("invis.modal.title")}
                                    </h4>
                                    <p className="text-sm text-[#0b1b2b]/70">
                                        {t("invis.modal.subtitle")}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setOpen(false)}
                                    className="rounded-full border border-[#0b1b2b]/20 px-3 py-1 text-sm hover:bg-[#0b1b2b]/5"
                                >
                                    {t("invis.controls.close")}
                                </button>
                            </div>
                        </motion.div>
                    </motion.button>
                )}
            </AnimatePresence>

        </section>
    );
}




function Arrow() {
    return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#e4b892] drop-shadow" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 19l-7-7 7-7" />
        </svg>
    );
}

// ==== Locations / Tabs ====


function LocationsTabs() {
    const { t, lang } = useSiteCopy();

    const MAP_HEIGHT = 330;

    const closedLabel = t("locations.labels.closed");
    const scheduleRows = useMemo(
        () => [
            { day: t("locations.days.monFri"), time: "9:00 - 20:00" },
            { day: t("locations.days.sat"), time: "9:00 - 15:00" },
            { day: t("locations.days.sun"), time: closedLabel, closed: true },
        ],
        [t, closedLabel]
    );
    const providenciaScheduleRows = useMemo(
        () => [
            { day: t("locations.days.monFri"), time: ["10:00 - 14:00", "16:00 - 20:00"] },
            { day: t("locations.days.sat"), time: "9:00 - 15:00" },
            { day: t("locations.days.sun"), time: closedLabel, closed: true },
        ],
        [t, closedLabel]
    );
    const holidayRows = useMemo(
        () => [
            { day: t("locations.holidayDates.dec25"), closed: true },
            { day: t("locations.holidayDates.jan1"), closed: true },
            { day: t("locations.holidayDates.feb1"), closed: true },
        ],
        [t]
    );

    const tabs = useMemo(
        () => ({
            "Dental City": {
                query: "Dental City By Dra. Linda Argote, Zapopan, Jalisco",
                address:
                    "Avenida Santa Margarita 4410, Jardín Real, 45136 Zapopan, Jal.",
                phones: ["33 3832 3296", "33 3832 3175"],
                whatsapp: "33 3308 7833",
                socials: [
                    { key: "facebook", label: "Facebook", href: "https://www.facebook.com/DentalCityOficial/", icon: FacebookIcon },
                    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/dentalcity_oficial/", icon: InstagramIcon },
                    { key: "whatsapp", label: "WhatsApp", href: WA_URL, icon: WhatsAppIcon },
                ],
                schedule: scheduleRows,
                holidays: holidayRows,
            },
            "Dental City Kids & Family": {
                query: "Dental City Kids & Family, Zapopan, Jalisco",
                address:
                    "Av. General Ramón Corona 2401, San Juan de Ocotán, 45019 Zapopan, Jal.",
                phones: ["33 3805 3232", "33 3624 3236"],
                whatsapp: "33 1969 9222",
                socials: [
                    { key: "doctoralia", label: "Doctoralia", href: "https://www.doctoralia.com.mx/clinicas/dental-city-kids-family-square-center", icon: DoctoraliaIcon },
                    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/dentalcity_kids/", icon: InstagramIcon },
                    { key: "whatsapp", label: "WhatsApp", href: WA_URL, icon: WhatsAppIcon },
                ],
                schedule: scheduleRows,
                holidays: holidayRows,
            },
            "Dental City Providencia": {
                displayName: "Dental City Smile Atelier",
                query: "Dental City Smile Atelier, Ottawa 1406, Providencia, Guadalajara, Jalisco",
                address:
                    "CentrOttawa Plaza · Ottawa 1406, local 7 (planta alta), esq. Pablo Neruda, Providencia, 44630 Guadalajara, Jal.",
                phones: ["33 4355 7150"],
                whatsapp: "33 4773 8427",
                socials: [
                    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/dentalcity.smileatelier/", icon: InstagramIcon },
                    { key: "whatsapp", label: "WhatsApp", href: "https://api.whatsapp.com/send?phone=5213347738427", icon: WhatsAppIcon },
                ],
                schedule: providenciaScheduleRows,
                holidays: holidayRows,
            },
        }),
        [scheduleRows, providenciaScheduleRows, holidayRows]
    );

    const [tab, setTab] = useState("Dental City");
    const [copied, setCopied] = useState(false);

    const mapEmbedSrc = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
    const mapOpenLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

    const telHref = useMemo(() => {
        const first = (tabs[tab]?.phones?.[0] || "").replace(/\D/g, "");
        const withCountry = first.startsWith("52") ? first : `52${first}`;
        return `tel:+${withCountry}`;
    }, [tab, tabs]);

    const normalizeMx = useCallback((rawNumber) => {
        const digits = String(rawNumber || "").replace(/\D/g, "");
        if (digits.startsWith("521")) return digits;
        if (digits.startsWith("52")) return "521" + digits.slice(2);
        if (digits.length === 10) return "521" + digits;
        return "521" + digits;
    }, []);

    const buildWaLink = useCallback((rawNumber, msg) => {
        const intl = normalizeMx(rawNumber);
        const text = encodeURIComponent(msg || "");
        return `https://api.whatsapp.com/send?phone=${intl}&text=${text}`;
    }, [normalizeMx]);

    const buildWaLinkNoText = useCallback((rawNumber) => {
        const intl = normalizeMx(rawNumber);
        return `https://api.whatsapp.com/send?phone=${intl}`;
    }, [normalizeMx]);

    const waHref = useMemo(() => {
        let msg;
        if (tab === "Dental City") msg = t("locations.msg.dc");
        else if (tab === "Dental City Providencia") msg = t("locations.msg.providencia");
        else msg = t("locations.msg.kids");
        return buildWaLink(tabs[tab]?.whatsapp, msg);
    }, [tab, tabs, buildWaLink, t]);

    const waHrefNoText = useMemo(() => {
        return buildWaLinkNoText(tabs[tab]?.whatsapp);
    }, [tab, tabs, buildWaLinkNoText]);

    const copy = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
        } catch {
            const ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            try {
                document.execCommand && document.execCommand("copy");
            } finally {
                document.body.removeChild(ta);
            }
            setCopied(true);
        } finally {
            setTimeout(() => setCopied(false), 1200);
        }
    };

    const active = tabs[tab];
    const isComingSoon = Boolean(active.comingSoon);

    const rightCardRef = useRef(null);
    const [rightHeight, setRightHeight] = useState(0);
    const [isMdUp, setIsMdUp] = useState(() =>
        typeof window !== "undefined"
            ? window.matchMedia("(min-width: 768px)").matches
            : true
    );

    useEffect(() => {
        try {
            const saved = sessionStorage.getItem("initialTab");
            if (saved && tabs[saved]) {
                setTab(saved);
                sessionStorage.removeItem("initialTab");
            }
        } catch { }
        const onSelect = (e) => {
            const k = e.detail;
            if (k && tabs[k]) setTab(k);
        };
        window.addEventListener("select-location-tab", onSelect);
        return () => window.removeEventListener("select-location-tab", onSelect);
    }, [tabs]);

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 768px)");
        const onMQ = (e) => setIsMdUp(e.matches);
        mq.addEventListener?.("change", onMQ);
        setIsMdUp(mq.matches);
        return () => mq.removeEventListener?.("change", onMQ);
    }, []);

    useEffect(() => {
        if (!rightCardRef.current) return;
        const measure = () => {
            const rect = rightCardRef.current.getBoundingClientRect();
            setRightHeight(Math.max(0, Math.round(rect.height)));
        };
        const ro = new ResizeObserver(() => requestAnimationFrame(measure));
        ro.observe(rightCardRef.current);
        window.addEventListener("resize", measure);
        measure();
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [tab]);

    const leftTopRef = useRef(null);
    const [mapHeight, setMapHeight] = useState(MAP_HEIGHT);

    // Las tarjetas se estiran a la altura de la fila, así que las medidas solo
    // crecen: sin reiniciarlas al cambiar de sucursal, la más alta deja
    // estiradas a las demás.
    const [measuredTab, setMeasuredTab] = useState(tab);
    if (measuredTab !== tab) {
        setMeasuredTab(tab);
        setMapHeight(MAP_HEIGHT);
        setRightHeight(0);
    }

    useEffect(() => {
        const el = leftTopRef.current;
        if (!el) return;
        const measure = () => {
            const rect = el.getBoundingClientRect();
            setMapHeight(Math.max(MAP_HEIGHT, Math.round(rect.height)));
        };
        const ro = new ResizeObserver(() => requestAnimationFrame(measure));
        ro.observe(el);
        window.addEventListener("resize", measure);
        measure();
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [tab]);

    return (
        <section id="ubicacion" className="section-elevated py-20 md:py-24">
            <Container>
                <SectionHeading overline={t("locations.eyebrow")} title={t("locations.title")} />

                <div id="ubicacion-panel" className="dc-clinic-panel mx-auto mt-10 max-w-5xl rounded-3xl p-6 md:p-8 scroll-mt-[132px]">
                    <div className="flex flex-wrap gap-2">
                        {Object.keys(tabs).map((k) => {
                            const isActive = k === tab;
                            const soon = Boolean(tabs[k]?.comingSoon);
                            return (
                                <button
                                    key={k}
                                    onClick={() => setTab(k)}
                                    className={[
                                        "relative rounded-full px-5 py-2.5 text-sm font-medium transition border",
                                        isActive
                                            ? "border-[#e4b892]/70 bg-[#1a3352]/90 text-white shadow-[0_0_20px_rgba(228,184,146,0.15)]"
                                            : "border-white/15 bg-[#0b1b2b]/50 text-white/75 hover:border-[#e4b892]/30 hover:bg-[#0b1b2b]/70",
                                    ].join(" ")}
                                >
                                    {k}
                                    {soon && (
                                        <span className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-[#e4b892]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[.14em] text-[#e4b892] ring-1 ring-[#e4b892]/30">
                                            <span className="relative flex h-1.5 w-1.5">
                                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e4b892] opacity-70" />
                                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e4b892]" />
                                            </span>
                                            {t("locations.comingSoon.badge")}
                                        </span>
                                    )}
                                    {isActive && (
                                        <span className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#e4b892]/50" />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h4 id="clinic-branch-heading" className="scroll-mt-[120px] text-2xl font-semibold tracking-wide md:scroll-mt-[132px]">{active.displayName || tab}</h4>
                            {isComingSoon ? (
                                <div className="inline-flex items-center gap-2 rounded-full border border-[#e4b892]/40 bg-[#e4b892]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[.16em] text-[#e4b892]">
                                    <SparkleIcon />
                                    {t("locations.comingSoon.badge")}
                                </div>
                            ) : (
                                <div className="inline-flex items-center gap-2 rounded-full border border-[#e4b89233] bg-white/5 px-3 py-1.5 text-xs text-white/90">
                                    <span className="text-[#e4b892]">{t("locations.labels.whatsapp")}:</span>
                                    <span className="opacity-90">{active.whatsapp}</span>
                                </div>
                            )}
                        </div>

                        <p className="mt-2 text-[15px]">
                            {isComingSoon ? (
                                <>
                                    <span className="text-[#e4b892] font-semibold">{t("locations.comingSoon.openingLabel")}:</span>{" "}
                                    <span className="text-white/85">{t("locations.comingSoon.openingValue")}</span>
                                </>
                            ) : (
                                <>
                                    <span className="text-[#e4b892] font-semibold">{t("locations.labels.phones")}:</span>{" "}
                                    <span className="text-white/85">{active.phones.join(" · ")}</span>
                                </>
                            )}
                        </p>

                        <div className="mt-3 h-[2px] w-full overflow-hidden rounded bg-white/10">
                            <div className="h-full w-full animate-[shine_3.6s_linear_infinite] bg-gradient-to-r from-transparent via-[#e4b892] to-transparent" />
                        </div>
                    </div>

                    <div className="mt-7 grid items-stretch gap-8 md:grid-cols-2">
                        {isComingSoon ? (
                        <div
                            ref={leftTopRef}
                            className="relative flex flex-col overflow-hidden rounded-2xl border border-[#e4b892]/25 bg-gradient-to-b from-[#13273f]/70 to-[#0b1b2b]/40 p-6"
                            style={{ minHeight: MAP_HEIGHT }}
                        >
                            <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e4b892] to-transparent opacity-80" />
                            <span className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#e4b892]/10 blur-3xl" />

                            <div className="text-[11px] uppercase tracking-[.28em] text-[#e4b892]/80">
                                {t("locations.comingSoon.eyebrow")}
                            </div>
                            <h5 className="font-display mt-2 text-[26px] font-semibold leading-snug">
                                <span className="golden-sweep">{t("locations.comingSoon.title")}</span>
                            </h5>
                            <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                                {t("locations.comingSoon.description")}
                            </p>

                            <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-[#e4b892]/40 to-transparent" />

                            <ul className="mt-5 flex-1 space-y-3">
                                {(t("locations.comingSoon.perks", { returnObjects: true, defaultValue: [] }) || []).map((perk, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e4b892]/15 ring-1 ring-[#e4b892]/30">
                                            <svg viewBox="0 0 24 24" className="h-3 w-3 text-[#e4b892]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6L9 17l-5-5" />
                                            </svg>
                                        </span>
                                        <span className="text-[15px] leading-relaxed text-white/85">{perk}</span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d8a07b] via-[#e4b892] to-[#d8a07b] px-5 py-2.5 text-sm font-semibold text-[#0b1b2b] shadow-[0_8px_24px_rgba(216,160,123,.28)] transition hover:brightness-110"
                            >
                                <WhatsAppIcon />
                                {t("locations.comingSoon.notifyCta")}
                            </a>
                            <p className="mt-2.5 text-center text-xs leading-relaxed text-white/50">
                                {t("locations.comingSoon.notifyNote")}
                            </p>
                        </div>
                        ) : (
                        <div
                            ref={leftTopRef}
                            className="relative flex flex-col rounded-2xl border border-[#e4b892]/15 bg-[#0b1b2b]/40 p-5"
                            style={{ minHeight: MAP_HEIGHT }}
                        >
                            <span className="pointer-events-none absolute left-3 top-3 h-[10px] w-[2px] rounded bg-[#e4b89266]" />
                            <span className="pointer-events-none absolute left-3 top-3 h-[2px] w-[10px] rounded bg-[#e4b89266]" />
                            <span className="pointer-events-none absolute right-3 bottom-3 h-[10px] w-[2px] rounded bg-[#e4b89266]" />
                            <span className="pointer-events-none absolute right-3 bottom-3 h-[2px] w-[10px] rounded bg-[#e4b89266]" />

                            <div className="mb-3 flex items-center gap-2">
                                <ClockIcon />
                                <h5 className="text-base font-semibold">{t("locations.labels.schedule")}</h5>
                            </div>

                            <ul className="relative ml-2 mt-2 pr-1 flex-1">
                                <span className="absolute left-2 top-0 h-full w-[2px] rounded bg-white/10" />
                                {active.schedule.map((s, i) => (
                                    <li key={i} className="relative mb-3 pl-8">
                                        <span className="absolute left-0 top-2 block h-3 w-3 rounded-full bg-[#d8a07b] shadow-[0_0_0_2px_rgba(216,160,123,.25)]" />
                                        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#0b1b2b]/50 px-4 py-3 ring-1 ring-[#e4b892]/10">
                                            <span className="text-[15px] text-white/90">{s.day}</span>
                                            {s.closed ? (
                                                <span className="rounded-full bg-red-500/15 px-3 py-1.5 text-xs font-semibold text-red-300">
                                                    {t("locations.labels.closed")}
                                                </span>
                                            ) : (
                                                <div className="flex flex-col items-end gap-1.5 sm:flex-row sm:flex-wrap sm:justify-end">
                                                    {[].concat(s.time).map((range) => (
                                                        <span key={range} className="relative grid place-items-center whitespace-nowrap px-3 py-1.5 text-xs font-semibold text-green-300 rounded-full bg-green-500/15 leading-[1] md:leading-normal">
                                                            <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-green-300/25" />
                                                            {range}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <div id="location-cta-buttons" className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <a
                                    href={waHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="order-1 sm:order-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-[#0b1b2b] transition hover:brightness-110"
                                >
                                    <WhatsAppIcon />
                                    {t("locations.cta.whatsapp")}
                                </a>

                                <a
                                    href={telHref}
                                    className="order-2 sm:order-1 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 transition hover:border-[#e4b89266] hover:bg-white/10"
                                >
                                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.47-1.15a2 2 0 0 1 2.11-.45c.84.3 1.71.51 2.61.63A2 2 0 0 1 22 16.92Z" />
                                    </svg>
                                    {t("locations.cta.call")}
                                </a>
                            </div>
                        </div>
                        )}

                        <div
                            className="overflow-hidden rounded-2xl border border-[#e4b892]/15 bg-black/20 shadow-[0_10px_25px_rgba(0,0,0,.3)]"
                            style={{ height: mapHeight }}
                        >
                            <iframe
                                title={t("locations.mapTitle", { name: tab })}
                                src={mapEmbedSrc(active.query)}
                                className="h-full w-full"
                                loading="lazy"
                                allowFullScreen
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>

                        {!isComingSoon && (
                        <div
                            className="relative flex flex-col rounded-2xl border border-[#e4b892]/15 bg-[#0b1b2b]/40 p-5"
                            style={isMdUp && rightHeight ? { height: `${rightHeight}px` } : undefined}
                        >
                            <div className="mb-3 flex items-center gap-2">
                                <HolidayIcon />
                                <h5 className="text-base font-semibold">{t("locations.labels.holidays")}</h5>
                            </div>

                            <ul className="relative ml-2 mt-2 flex-1 overflow-visible pr-1">
                                <span className="absolute left-2 top-0 h-full w-[2px] rounded bg-white/10" />
                                {active.holidays.map((h, i) => (
                                    <li key={i} className="relative mb-3 pl-8">
                                        <span className="absolute left-0 top-2 block h-3 w-3 rounded-full bg-[#edb791] shadow-[0_0_0_2px_rgba(237,183,145,.25)]" />
                                        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#0b1b2b]/50 px-4 py-3 ring-1 ring-[#e4b892]/10">
                                            <span className="text-[15px] text-white/90">{h.day}</span>
                                            {h.closed ? (
                                                <span className="rounded-full bg-red-500/15 px-3 py-1.5 text-xs font-semibold text-red-300">{t("locations.labels.closed")}</span>
                                            ) : (
                                                <span className="rounded-full bg-[#d8a07b]/15 px-3 py-1.5 text-xs font-semibold text-[#edb791] shadow-[inset_0_0_0_1px_rgba(216,160,123,.25)]">
                                                    {h.note || t("locations.labels.specialHours")}
                                                </span>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        )}

                        <div
                            ref={rightCardRef}
                            className={`relative rounded-2xl border border-[#e4b892]/15 bg-[#0b1b2b]/40 p-4 ${isComingSoon ? "md:col-span-2" : ""}`}
                        >
                            <span className="pointer-events-none absolute left-0 top-0 h-[2px] w-6 rounded-r bg-[#e4b89266]" />
                            <span className="pointer-events-none absolute left-0 top-0 h-6 w-[2px] rounded-b bg-[#e4b89266]" />
                            <span className="pointer-events-none absolute right-0 bottom-0 h-[2px] w-6 rounded-l bg-[#e4b89266]" />
                            <span className="pointer-events-none absolute right-0 bottom-0 h-6 w-[2px] rounded-t bg-[#e4b89266]" />

                            <div className="text-xs uppercase tracking-[.2em] text-white/50">{t("locations.labels.address")}</div>
                            <p className="mt-2 text-[15px] leading-relaxed text-white/90">{active.address}</p>
                            {isComingSoon && (
                                <p className="mt-2 text-[13px] italic leading-relaxed text-[#e4b892]/80">
                                    {t("locations.comingSoon.addressNote")}
                                </p>
                            )}
                            <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                    onClick={() => copy(active.address)}
                                    className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/90 transition hover:border-[#e4b89266] hover:bg-white/10"
                                    title={t("locations.copy.copyAddressTitle")}
                                >
                                    {copied ? t("locations.copy.copied") : t("locations.copy.copy")}
                                </button>
                                <a
                                    href={mapOpenLink(active.query)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/90 transition hover:border-[#e4b89266] hover:bg-white/10"
                                >
                                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                                        <path d="M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 1 1 18 0Z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                    {t("locations.cta.viewMaps")}
                                </a>
                            </div>

                            <div className="mt-6 text-xs uppercase tracking-[.2em] text-white/50">{t("locations.labels.followUs")}</div>
                            <p className="mt-2 text-[15px] leading-relaxed text-white/90">
                                {tab === "Dental City" && t("locations.follow.dc")}
                                {tab === "Dental City Kids & Family" && t("locations.follow.kids")}
                                {tab === "Dental City Providencia" && t("locations.follow.providencia")}
                                {isComingSoon && t("locations.comingSoon.followNote")}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-3">
                                {active.socials.map(({ key, label, href, icon: Icon }) => {
                                    const finalHref = key === "whatsapp" ? waHrefNoText : href;
                                    return (
                                        <a
                                            key={key}
                                            href={finalHref}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={label}
                                            className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/90 transition hover:border-[#e4b89266] hover:bg-white/10"
                                        >
                                            <span className="text-[#e4b892cc] group-hover:drop-shadow-[0_0_6px_rgba(228,184,146,.4)]">
                                                {React.createElement(Icon)}
                                            </span>
                                            <span className="hidden sm:inline">{label}</span>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}



/* Iconos */
function ClockIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#d8a07b]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
        </svg>
    );
}
function SparkleIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
            <path d="M12 2.5l1.9 5.1 5.1 1.9-5.1 1.9L12 16.5l-1.9-5.1L5 9.5l5.1-1.9L12 2.5Z" />
            <path d="M18.5 15l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4Z" opacity=".65" />
        </svg>
    );
}
function HolidayIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#d8a07b]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
            <path d="M12 14l1.2 2.5 2.8.4-2 2 0.5 2.8-2.5-1.3-2.5 1.3 0.5-2.8-2-2 2.8-.4L12 14z" fill="#d8a07b" stroke="none" transform="translate(0, -1.2)" />
        </svg>
    );
}

function FacebookIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M22 12.06C22 6.48 17.52 2 11.94 2S2 6.48 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H8.4v-2.9h2.04V9.41c0-2.02 1.2-3.14 3.04-3.14.88 0 1.8.16 1.8.16v1.98h-1.01c-.99 0-1.29.62-1.29 1.25v1.5h2.2l-.35 2.9h-1.86V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
        </svg>
    );
}
function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7Zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
        </svg>
    );
}
function WhatsAppIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M.5 12C.5 5.9 5.4 1 11.5 1S22.5 5.9 22.5 12 17.6 23 11.5 23c-1.9 0-3.8-.5-5.4-1.5L2 22l.5-4.1A10.4 10.4 0 0 1 .5 12Zm5.8 6.6c1.5.9 3.2 1.4 5.2 1.4 5.7 0 8.9-3.8 8.9-8.9 0-5-3.9-8.9-8.9-8.9-5.1 0-8.9 3.9-8.9 8.9 0 2 .5 3.7 1.4 5.1l-.9 3.3 3.2-.9Zm10-5.1c-.1-.1-.4-.2-.9-.5s-.8-.4-.9.1c-.3.5-.5.6-1 .5-1-.2-1.9-.9-2.6-1.7-.3-.4-.6-.8-.7-1.2-.1-.3 0-.5.2-.7l.3-.4c.2-.2.3-.3.2-.6l-.5-1.2c-.1-.3-.3-.6-.6-.5h-.5c-.2 0-.5.1-.7.4-.7.8-1 1.8-.9 2.9.1 1 .6 2 1.4 2.9 1 .9 2.1 1.6 3.4 1.9 1 .3 2 .2 2.8-.4.2-.2.5-.5.5-.8 0-.3 0-.4-.2-.5Z" />
        </svg>
    );
}
function DoctoraliaIcon() {
    // Marca neutra estilo “estrella/cruz”
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M10.5 2h3v6.5H20v3h-6.5V20h-3v-8.5H4v-3h6.5V2Z" />
        </svg>
    );
}





function FAQ() {
    const { t, lang } = useSiteCopy(); // usa el namespace donde guardes estas claves, p. ej. 'home'

    // Cargamos el arreglo de Q&A desde i18n
    const data = t("faq.items", { returnObjects: true });

    const [open, setOpen] = useState(0);

    return (
        <section className="section-dark relative py-20 md:py-24">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] animate-[faqShimmer_6s_linear_infinite] bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b]" />

            <Container>
                <SectionHeading overline={t("faq.eyebrow")} title={t("faq.title")} />

                <div className="mx-auto mt-10 max-w-3xl overflow-visible rounded-2xl border border-white/12 bg-white/[0.04] p-1 shadow-[0_20px_60px_rgba(0,0,0,.4)] ring-1 ring-white/10">
                    <div className="rounded-2xl bg-gradient-to-br from-[#c89b7b33] via-transparent to-[#e4b89222] p-[1px]">
                        <div className="rounded-2xl bg-[#0f2136]/50 backdrop-blur">
                            {data.map((item, idx) => {
                                const isOpen = open === idx;
                                return (
                                    <motion.div key={idx} initial={false} className="relative overflow-visible">
                                        {idx !== 0 && (
                                            <div className="mx-5 my-2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                                        )}

                                        <button
                                            onClick={() => setOpen(isOpen ? -1 : idx)}
                                            aria-expanded={isOpen}
                                            className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-5 py-4 text-left outline-none transition"
                                        >
                                            <span className="relative grid h-5 w-5 place-items-center">
                                                <span className="absolute inset-0 rounded-full bg-[#e4b892]/30 blur-[6px] opacity-60 group-hover:opacity-90 transition-opacity" />
                                                <span className="relative h-2.5 w-2.5 rounded-full bg-[#e4b892] shadow-[0_0_0_2px_rgba(228,184,146,.35)]" />
                                            </span>

                                            <span className="text-[17px] font-medium text-white/90 transition group-hover:text-white">
                                                {item.q}
                                            </span>

                                            <motion.span
                                                aria-hidden
                                                className="ml-2 grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80"
                                                initial={false}
                                                animate={{ rotate: isOpen ? 180 : 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M6 9l6 6 6-6" />
                                                </svg>
                                            </motion.span>

                                            <span
                                                aria-hidden
                                                className={[
                                                    "pointer-events-none absolute left-5 right-5 bottom-1 h-[2px] origin-left rounded",
                                                    "bg-gradient-to-r from-transparent via-[#e4b892] to-transparent",
                                                    isOpen ? "scale-x-100 opacity-90" : "scale-x-0 opacity-0",
                                                    "transition-all duration-300",
                                                ].join(" ")}
                                            />
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    key="content"
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.28, ease: "easeOut" }}
                                                    className="overflow-hidden px-5"
                                                >
                                                    <motion.div
                                                        initial={{ y: -4 }}
                                                        animate={{ y: 0 }}
                                                        exit={{ y: -4 }}
                                                        className="relative mb-4 mr-1 rounded-xl border border-white/10 bg-white/5 p-4 text-[15px] leading-relaxed text-white/80"
                                                    >
                                                        <span className="pointer-events-none absolute left-3 right-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#e4b89288] to-transparent" />
                                                        {item.a}
                                                    </motion.div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
/* =========================
   Dev tests (ligeros)
   ========================= */
function DevTests() {
    useEffect(() => {
        console.assert(typeof document !== "undefined", "Test: document disponible");
    }, []);
    return null;
}

