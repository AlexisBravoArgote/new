import React from "react";
import { motion } from "framer-motion";
import { useSiteCopy } from "./SiteCopyContext.jsx";

const WHATSAPP_NUMBER = "523333087833";
const POLUS_IMAGE_SRC = "/assets/polus-beyond-blanqueamiento.webp";

function Container({ children, className = "" }) {
    return <div className={`mx-auto w-full max-w-6xl px-6 md:px-8 ${className}`}>{children}</div>;
}

function SnowflakeIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20M4.9 6l14.2 12M19.1 6 4.9 18" />
            <path d="m9.5 3.5 2.5 2 2.5-2M9.5 20.5l2.5-2 2.5 2" />
        </svg>
    );
}

function WavesIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
            <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
        </svg>
    );
}

function TimerIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="13.5" r="7.5" />
            <path d="M12 9.5v4l2.5 1.5M9.5 2.5h5" />
        </svg>
    );
}

function RobotArmIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 21h8M9 21v-5" />
            <circle cx="9" cy="14" r="2" />
            <path d="m10.4 12.6 4.1-4.1" />
            <circle cx="15.5" cy="7.5" r="1.5" />
            <path d="M17 6.5c1.8-.9 3.3-.2 4 1.2-1.6.4-2.8 1.3-3.6 2.8" />
        </svg>
    );
}

const FEATURE_ICONS = [SnowflakeIcon, WavesIcon, TimerIcon, RobotArmIcon];

export default function PolusWhiteningSection({ className = "", showTreatmentCta = true }) {
    const { t } = useSiteCopy();

    const paragraphs = t("polus.paragraphs", { returnObjects: true, defaultValue: [] }) || [];
    const features = t("polus.features", { returnObjects: true, defaultValue: [] }) || [];
    const chips = t("polus.chips", { returnObjects: true, defaultValue: [] }) || [];
    const compareRows = t("polus.compare.rows", { returnObjects: true, defaultValue: [] }) || [];
    const imageTitle = t("polus.imageTitle", { defaultValue: "Nuestro robot de blanqueamiento" });
    const waHref = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
        t("polus.waMessage", {
            defaultValue: "Hola 👋 me gustaría agendar un blanqueamiento con el robot Polus de Beyond en Dental City.",
        })
    )}`;

    return (
        <section id="blanqueamiento-polus-beyond" className={`relative overflow-hidden py-16 md:py-20 ${className}`}>
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(120,170,255,0.08),transparent_65%)]" />

            <Container className="relative">
                <div className="text-center">
                    <p className="section-eyebrow mb-4">
                        {t("polus.eyebrow", { defaultValue: "BLANQUEAMIENTO CON ROBOT" })}
                    </p>
                    <div className="relative inline-block">
                        <h2 className="font-display text-2xl font-semibold md:text-4xl">
                            <span className="golden-sweep">
                                {t("polus.title", { defaultValue: "Polus de Beyond" })}
                            </span>
                        </h2>
                        <span className="title-underline" aria-hidden />
                    </div>
                    <p className="mx-auto mt-8 max-w-3xl text-base leading-relaxed text-white/70 md:text-[17px]">
                        {t("polus.subtitle", {
                            defaultValue:
                                "Blanqueamiento dental asistido por robot con mínima sensibilidad, en solo 2 sesiones de 10 minutos.",
                        })}
                    </p>
                </div>

                <div className="mx-auto mt-8 max-w-3xl space-y-5 text-center text-base leading-relaxed text-white/75 md:text-[17px]">
                    {paragraphs.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>

                {chips.length > 0 && (
                    <div className="mt-7 flex flex-wrap justify-center gap-2">
                        {chips.map((chip) => (
                            <span
                                key={chip}
                                className="rounded-full border border-[#e4b892]/30 bg-[#e4b892]/10 px-3.5 py-1.5 text-xs font-medium text-[#e4b892]"
                            >
                                {chip}
                            </span>
                        ))}
                    </div>
                )}

                <h3 className="mt-12 text-center text-lg font-semibold text-[#e4b892] md:text-xl">
                    {t("polus.featuresTitle", { defaultValue: "Qué lo hace diferente" })}
                </h3>

                <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-rows-2">
                        {features.map((feature, i) => {
                            const Icon = FEATURE_ICONS[i] ?? SnowflakeIcon;
                            return (
                                <motion.article
                                    key={i}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-40px" }}
                                    transition={{ duration: 0.45, delay: (i % 2) * 0.06 }}
                                    className="dc-service-card flex h-full flex-col items-center justify-center rounded-2xl p-6 text-center"
                                >
                                    <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e4b892]/15 text-[#e4b892] ring-1 ring-[#e4b892]/25">
                                        <Icon />
                                    </span>
                                    <h4 className="font-display mt-4 text-base font-semibold tracking-tight text-white md:text-[17px]">
                                        {feature.title}
                                    </h4>
                                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">{feature.description}</p>
                                </motion.article>
                            );
                        })}
                    </div>

                    <motion.aside
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5 }}
                        className="mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
                    >
                        <figure className="dc-treatment-video-card flex h-full flex-col items-center rounded-2xl p-4 md:p-5">
                            <h3 className="text-center text-base font-semibold text-[#e4b892] md:text-lg">{imageTitle}</h3>
                            <div className="relative mt-4 flex w-full flex-1 items-center justify-center rounded-xl bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(228,184,146,0.16),transparent_70%)] py-4">
                                <img
                                    src={POLUS_IMAGE_SRC}
                                    alt={t("polus.imageAlt", { defaultValue: "Robot de blanqueamiento dental Polus de Beyond" })}
                                    width={443}
                                    height={1024}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-auto max-h-[420px] w-auto object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]"
                                />
                            </div>
                        </figure>
                    </motion.aside>
                </div>

                {compareRows.length > 0 && (
                    <div className="mt-14">
                        <h3 className="text-center text-lg font-semibold text-[#e4b892] md:text-xl">
                            {t("polus.compare.title", { defaultValue: "¿Por qué es mejor que un blanqueamiento tradicional?" })}
                        </h3>
                        <div className="mt-6 grid gap-6 md:grid-cols-2">
                            {[
                                { key: "traditional", label: t("polus.compare.traditionalLabel", { defaultValue: "Blanqueamiento tradicional" }), highlight: false },
                                { key: "polus", label: t("polus.compare.polusLabel", { defaultValue: "Polus de Beyond" }), highlight: true },
                            ].map((col) => (
                                <motion.div
                                    key={col.key}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-40px" }}
                                    transition={{ duration: 0.45, delay: col.highlight ? 0.06 : 0 }}
                                    className={[
                                        "rounded-2xl p-6",
                                        col.highlight
                                            ? "border border-[#e4b892]/45 bg-[#e4b892]/[0.07] shadow-[0_0_30px_rgba(228,184,146,0.12)]"
                                            : "border border-white/10 bg-[#0b1b2b]/40",
                                    ].join(" ")}
                                >
                                    <h4 className={`font-display text-lg font-semibold ${col.highlight ? "text-[#e4b892]" : "text-white/80"}`}>
                                        {col.label}
                                    </h4>
                                    <ul className="mt-4 space-y-4">
                                        {compareRows.map((row) => (
                                            <li key={row.label} className="flex items-start gap-3">
                                                <span
                                                    className={[
                                                        "mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full ring-1",
                                                        col.highlight
                                                            ? "bg-[#e4b892]/15 text-[#e4b892] ring-[#e4b892]/30"
                                                            : "bg-white/5 text-white/40 ring-white/15",
                                                    ].join(" ")}
                                                >
                                                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                        {col.highlight ? <path d="M20 6 9 17l-5-5" /> : <path d="M6 12h12" />}
                                                    </svg>
                                                </span>
                                                <span className="text-[15px] leading-relaxed">
                                                    <span className="block text-xs font-semibold uppercase tracking-[.14em] text-white/50">{row.label}</span>
                                                    <span className={col.highlight ? "text-white/90" : "text-white/65"}>{row[col.key]}</span>
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                    <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d8a07b] via-[#e4b892] to-[#d8a07b] px-7 text-[15px] font-semibold text-[#0b1b2b] shadow-[0_8px_24px_rgba(216,160,123,.3)] transition hover:brightness-110"
                    >
                        {t("polus.ctaWhatsapp", { defaultValue: "Agendar mi blanqueamiento" })}
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                    </a>
                    {showTreatmentCta && (
                    <a
                        href="/tratamientos/blanqueamientos"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#e4b892]/40 px-7 text-[15px] font-medium text-white/90 transition hover:border-[#e4b892]/70 hover:bg-[#e4b892]/10"
                    >
                        {t("polus.ctaTreatment", { defaultValue: "Ver blanqueamiento dental" })}
                    </a>
                    )}
                </div>
            </Container>
        </section>
    );
}
