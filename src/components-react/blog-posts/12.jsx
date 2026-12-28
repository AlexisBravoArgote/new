import React from "react";
import TopBar from "../TopBar.jsx";
import Footer from "../Footer.jsx";

const blanqueamiento = "/assets/blanqueamiento.jpg";
const polus = "/assets/polus-beyond-blanqueamiento.webp";

function Container({ children, className = "" }) {
    return (
        <div className={`mx-auto w-full max-w-4xl px-6 md:px-8 ${className}`}>
            {children}
        </div>
    );
}

function Eyebrow({ children }) {
    return (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e4b89233] bg-white/5 px-3 py-1 text-[11px] tracking-[.35em] text-[#e4b892]">
            {children}
        </span>
    );
}

function DataTable({ caption, columns, rows }) {
    return (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
            <table className="min-w-full text-left text-sm text-white/85">
                <caption className="bg-white/[.04] px-4 py-3 text-left text-sm font-medium text-[#e4b892]">
                    {caption}
                </caption>
                <thead className="bg-white/[.03] text-xs uppercase tracking-[.12em] text-white/55">
                    <tr>
                        {columns.map((column) => (
                            <th key={column} className="px-4 py-2 font-medium">
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row[0]} className="border-t border-white/10">
                            {row.map((cell, i) => (
                                <td key={i} className={`px-4 py-2 ${i === 0 ? "font-medium text-white" : ""}`}>
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function BlogPost12() {
    const post = {
        id: "12",
        title: "Review: blanqueamiento con Polus de Beyond",
        excerpt:
            "El blanqueamiento dental profesional busca aclarar el tono del diente con peróxido de hidrógeno. El Polus de Beyond añade luz y ultrasonido para acelerar esa reacción. Esta revisión resume lo que muestran un estudio de laboratorio de la Universidad de Rochester y la patente del aparato.",
        cover: blanqueamiento,
        category: "Estética",
        tags: ["Blanqueamiento", "Polus", "Beyond", "Ultrasonido"],
        date: "2026-12-28",
        readingMin: 8,
    };

    return (
        <>
            <TopBar />

            <main className="min-h-dvh bg-[#0f2237]">
                <section className="relative overflow-hidden bg-[radial-gradient(70%_70%_at_50%_0%,rgba(255,255,255,0.08),transparent_60%)]">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b]" />
                    <Container className="py-8 md:py-10">
                        <nav className="text-sm text-white/70">
                            <a href="/blog" className="hover:underline">
                                Blog & Research
                            </a>{" "}
                            <span className="opacity-50">/</span>{" "}
                            <a href="/blog?cat=Estética" className="hover:underline">
                                Estética
                            </a>{" "}
                            <span className="opacity-50">/</span>{" "}
                            <span className="text-white">{post.title}</span>
                        </nav>

                        <header className="mt-4 md:mt-6">
                            <Eyebrow>ESTÉTICA DENTAL</Eyebrow>
                            <h1 className="mt-3 text-3xl md:text-5xl font-semibold leading-tight">
                                <span className="golden-sweep">{post.title}</span>
                            </h1>

                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] tracking-[.18em] uppercase text-white/60">
                                <time dateTime={post.date}>
                                    {new Date(post.date).toLocaleDateString("es-MX", {
                                        year: "numeric",
                                        month: "long",
                                        day: "2-digit",
                                    })}
                                </time>
                                <span className="text-white/30">•</span>
                                <span>{post.readingMin} min</span>
                            </div>
                        </header>
                    </Container>

                    <div className="mt-6">
                        <Container className="max-w-6xl">
                            <div className="rounded-[28px] bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b] p-[1.5px] shadow-[0_18px_50px_rgba(0,0,0,.35)]">
                                <div className="rounded-[26px] overflow-hidden bg-[#0f2237]/90 backdrop-blur">
                                    <div className="relative w-full aspect-[16/9]">
                                        <img
                                            src={post.cover}
                                            alt={post.title}
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />
                                        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b]" />
                                    </div>
                                </div>
                            </div>
                        </Container>
                    </div>
                </section>

                <section className="py-10 md:py-12">
                    <Container>
                        <p className="text-white/85 text-lg leading-relaxed">{post.excerpt}</p>

                        <div className="mt-8 grid gap-6">
                            <article className="rounded-3xl bg-white/[.04] border border-white/10 p-6">
                                <h2 className="text-2xl font-semibold text-[#e4b892]">
                                    1. Cómo blanquea el peróxido
                                </h2>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    El agente principal de casi todos los blanqueamientos, en consultorio
                                    y en casa, es el peróxido de hidrógeno. Al activarse, libera oxígeno
                                    y radicales que rompen los dobles enlaces de las moléculas largas y
                                    pigmentadas que manchan el esmalte. El resultado es un diente más
                                    claro, no un cambio de la estructura del diente.
                                </p>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    Esa activación puede hacerse con luz, con un catalizador o con ambos.
                                    La patente del aparato señala que el calor se ha desaconsejado por su
                                    posible relación con reabsorción radicular externa, y que por eso la
                                    luz se volvió el método más usado en consultorio: halógena, arco de
                                    plasma, LED o láser. El ultrasonido, por su parte, ya se usaba en
                                    endodoncia para activar soluciones de irrigación.
                                </p>
                            </article>

                            <article className="rounded-3xl bg-white/[.04] border border-white/10 p-6">
                                <h2 className="text-2xl font-semibold text-[#e4b892]">
                                    2. Qué hace distinto al Polus
                                </h2>
                                <div className="mt-5 flex justify-center rounded-2xl bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(228,184,146,0.14),transparent_70%)] py-6">
                                    <img
                                        src={polus}
                                        alt="Equipo de blanqueamiento Polus de Beyond"
                                        width={443}
                                        height={1024}
                                        className="h-auto max-h-[420px] w-auto object-contain"
                                    />
                                </div>
                                <p className="mt-5 text-white/85 leading-relaxed">
                                    La patente estadounidense US 11,000,353 B2, de Beyond International,
                                    describe un aparato con tres generadores de ultrasonido y varias
                                    fuentes de luz. Los tres ultrasonidos están sobre una superficie
                                    cóncava y apuntan en ángulos distintos: uno hacia el frente de la
                                    boca y los otros dos hacia cada lado. Así cubren la arcada completa,
                                    en lugar de un solo punto.
                                </p>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    La luz sale de una lámpara halógena y de un arreglo de LED. La luz
                                    halógena pasa por una lente térmica, una lente de filtro y unas
                                    200,000 fibras ópticas, que la llevan a dos filas de salida, una
                                    arriba y otra abajo. Los LED quedan entre esas dos filas. La patente
                                    indica una frecuencia central de ultrasonido de alrededor de 40 kHz,
                                    y un pico de los LED entre 450 y 475 nm, dentro del espectro de luz
                                    azul.
                                </p>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    El gel descrito en la patente es de peróxido, de preferencia entre
                                    30% y 40%, y en el ejemplo preferido es un gel de dos partes: cerca
                                    de 35% de peróxido de hidrógeno y un catalizador. Antes de aplicarlo,
                                    se protegen las encías con una barrera gingival. Luego la luz y el
                                    ultrasonido se emiten al mismo tiempo sobre el gel y los dientes.
                                </p>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    Según la misma patente, el ultrasonido acelera la descomposición del
                                    peróxido, la liberación de oxígeno activo y la difusión del peróxido
                                    hacia el esmalte. También aumenta la actividad del catalizador. El
                                    efecto buscado es el mismo blanqueamiento químico, en menos tiempo.
                                </p>
                            </article>

                            <article className="rounded-3xl bg-white/[.04] border border-white/10 p-6">
                                <h2 className="text-2xl font-semibold text-[#e4b892]">
                                    3. El estudio de la Universidad de Rochester
                                </h2>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    En 2018, Wang, Zhao, Zhang, Malmström y Ren, de la Universidad de
                                    Rochester, presentaron en la sesión general del IADR el trabajo
                                    “Efficacy and Peroxide Diffusion of Ultrasound Enhanced Tooth
                                    Whitening”. El objetivo fue medir si el ultrasonido mejora el
                                    blanqueamiento asistido por luz y si cambia la difusión del peróxido
                                    a través del esmalte. Beyond International donó los materiales del
                                    estudio. Es un estudio in vitro, no un ensayo clínico en pacientes.
                                </p>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    Prepararon 54 discos de esmalte bovino de 1.0 mm de grosor. La mitad
                                    se tiñó en café a 55 °C durante 24 horas y se dividió en tres grupos:
                                    gel de peróxido al 35% solo (GEL), gel más luz (GEL/LT) y gel más
                                    luz más ultrasonido de 40 kHz (GEL/LT/US). El cambio de color se
                                    midió con espectrofotómetro a los 5, 15, 30, 45 y 60 minutos, en el
                                    espacio de color CIE Lab, como ΔE. Los otros 27 discos se montaron
                                    sobre cámaras pulpares artificiales para medir cuánto peróxido
                                    atravesaba el esmalte, en μg/ml.
                                </p>

                                <DataTable
                                    caption="Cambio de color ΔE. A mayor ΔE, mayor cambio de tono."
                                    columns={["Grupo", "5 min", "15 min", "30 min", "45 min", "60 min"]}
                                    rows={[
                                        ["Gel solo", "3.8", "7.3", "9.3", "11.5", "13.2"],
                                        ["Gel + luz", "4.7", "9.2", "11.6", "13.7", "17.5"],
                                        ["Gel + luz + ultrasonido", "4.4", "11.8", "17.6", "21.3", "23.5"],
                                    ]}
                                />

                                <p className="mt-4 text-white/85 leading-relaxed">
                                    A los 5 minutos no hubo diferencias significativas entre los tres
                                    grupos. A los 15 minutos, el gel con luz y el gel con luz y
                                    ultrasonido ya superaban al gel solo. A los 30, 45 y 60 minutos, el
                                    grupo con ultrasonido quedó por encima de los otros dos. El grupo
                                    con ultrasonido llegó a un ΔE de 17.5 en 30 minutos; el grupo con
                                    luz sola necesitó 60 minutos para llegar a 17.5. Los autores
                                    equivalen ese ΔE a un cambio de 10 tonos, de A4 a A2.
                                </p>

                                <DataTable
                                    caption="Peróxido difundido a través del esmalte (μg/ml)."
                                    columns={["Grupo", "5 min", "10 min", "15 min", "30 min", "60 min"]}
                                    rows={[
                                        ["Gel solo", "0.3", "0.9", "1.2", "4.6", "8.6"],
                                        ["Gel + luz", "1.4", "2.2", "5.4", "6.8", "10.2"],
                                        ["Gel + luz + ultrasonido", "3.2", "4.6", "5.5", "6.9", "10.2"],
                                    ]}
                                />

                                <p className="mt-4 text-white/85 leading-relaxed">
                                    La difusión de peróxido fue significativamente mayor con ultrasonido
                                    a los 5 y 10 minutos. A partir de los 15 minutos, el grupo con luz y
                                    el grupo con luz y ultrasonido quedaron parecidos entre sí, y ambos
                                    por encima del gel solo durante todo el experimento. La conclusión
                                    de los autores es directa: el ultrasonido aumentó la eficacia del
                                    blanqueamiento asistido por luz y aceleró la difusión del peróxido
                                    a través del esmalte, en laboratorio.
                                </p>
                            </article>

                            <article className="rounded-3xl bg-white/[.04] border border-white/10 p-6">
                                <h2 className="text-2xl font-semibold text-[#e4b892]">
                                    4. Por qué es una buena opción
                                </h2>
                                <ul className="mt-3 list-disc pl-6 text-white/85 leading-relaxed space-y-2">
                                    <li>
                                        <b>Llega antes al mismo cambio de color.</b> En el estudio, el
                                        ultrasonido alcanzó en 30 minutos el ΔE que la luz sola alcanzó
                                        en 60. Menos tiempo de gel sobre el diente es una ventaja
                                        práctica para el paciente.
                                    </li>
                                    <li>
                                        <b>El ultrasonido trabaja desde el inicio.</b> La mayor difusión
                                        de peróxido se vio en los primeros 10 minutos, justo cuando
                                        empieza la reacción.
                                    </li>
                                    <li>
                                        <b>Cubre toda la arcada.</b> Tres emisores de ultrasonido, en
                                        ángulos distintos, están pensados para el frente y los lados de
                                        la boca, no para un solo diente.
                                    </li>
                                    <li>
                                        <b>La luz se filtra antes de llegar al diente.</b> La patente
                                        describe una lente térmica y una lente de filtro entre la
                                        lámpara halógena y las fibras ópticas, para no llevar el calor
                                        de la lámpara directo al esmalte.
                                    </li>
                                    <li>
                                        <b>Sigue siendo un blanqueamiento profesional.</b> El gel es de
                                        alta concentración, las encías se protegen y el tiempo lo
                                        controla el dentista.
                                    </li>
                                </ul>
                            </article>

                            <article className="rounded-3xl bg-white/[.04] border border-white/10 p-6">
                                <h2 className="text-2xl font-semibold text-[#e4b892]">
                                    5. Lo que estos documentos no demuestran
                                </h2>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    El estudio de Rochester se hizo en discos de esmalte bovino, no en
                                    pacientes. No midió sensibilidad, duración del resultado ni
                                    satisfacción. El cambio de 10 tonos es la equivalencia que los
                                    autores dan a un ΔE de 17.5 en laboratorio, no una promesa para
                                    cada persona. El resultado real depende del tono inicial, del tipo
                                    de mancha y de la salud del diente.
                                </p>
                                <p className="mt-3 text-white/85 leading-relaxed">
                                    En Dental City el protocolo clínico del Polus es de 2 sesiones de
                                    10 minutos. Ese tiempo de consulta es el protocolo que usamos; no
                                    es el mismo diseño de 30 o 60 minutos del estudio de laboratorio.
                                    Por eso no presentamos las cifras del estudio como el resultado
                                    garantizado de una cita.
                                </p>
                            </article>

                            <article className="rounded-3xl bg-white/[.04] border border-white/10 p-6">
                                <h2 className="text-2xl font-semibold text-[#e4b892]">Fuentes</h2>
                                <ul className="mt-3 list-disc pl-6 text-white/85 leading-relaxed space-y-2">
                                    <li>
                                        Wang L, Zhao X, Zhang S, Malmström H, Ren Y. Efficacy and
                                        Peroxide Diffusion of Ultrasound Enhanced Tooth Whitening.
                                        Resumen presentado en la sesión general del IADR, 2018.
                                        Universidad de Rochester. Beyond International donó los
                                        materiales del estudio.
                                    </li>
                                    <li>
                                        Hsu A. Teeth whitening apparatus. Patente US 11,000,353 B2.
                                        Beyond International, Inc. Concedida el 11 de mayo de 2021.
                                    </li>
                                </ul>
                            </article>
                        </div>

                        <p className="mt-10 text-white/85 leading-relaxed text-lg">
                            Este tipo de blanqueamiento con Polus de Beyond está disponible en Dental
                            City by Dra. Linda Argote. Si quieres valorar si es la mejor opción para
                            tu caso, agenda una cita y revisamos el tono, las manchas y la salud de
                            tus dientes antes de empezar.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-2">
                            {post.tags.map((t) => (
                                <span
                                    key={t}
                                    className="rounded-full border border-[#e4b89233] bg-white/5 px-3 py-1 text-sm text-[#e4b892]"
                                >
                                    #{t}
                                </span>
                            ))}
                        </div>

                        <div className="mt-10 flex flex-wrap gap-3">
                            <a
                                href="/blog"
                                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-white/85 hover:bg-white/10 transition"
                            >
                                ← Volver al blog
                            </a>
                            <a
                                href="/tratamientos/blanqueamientos"
                                className="rounded-xl bg-gradient-to-r from-[#c89b7b] via-[#e4b892] to-[#c89b7b] px-4 py-2 text-[#0f2237] font-medium hover:brightness-110 transition"
                            >
                                Ver blanqueamiento en Dental City
                            </a>
                        </div>
                    </Container>
                </section>
            </main>

            <Footer />

            <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .golden-sweep {
          color: transparent;
          background-image: linear-gradient(90deg,#c89b7b 0%,#e4b892 20%,#f4d3b3 35%,#e4b892 60%,#c89b7b 100%);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
          display: inline-block;
        }
      `}</style>
        </>
    );
}
