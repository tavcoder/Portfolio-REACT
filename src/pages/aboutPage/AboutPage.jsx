/*AboutPage.jsx*/
import {
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaJsSquare,
    FaGitAlt,
    FaGithub,
    FaNpm,
    FaCode,
    FaChrome,
    FaTachometerAlt,
    FaFlask,
} from "react-icons/fa";
import {
    SiTanstack,
    SiReactrouter,
    SiFigma,
    SiSupabase,
    SiVite,
    SiTypescript,
} from "react-icons/si";
import { Chip } from '../../components/ui/chip/Chip.jsx';
import { ButtonLink } from '../../components/ui/buttonLink/ButtonLink.jsx';
import './AboutPage.css'

const SECTIONS = [
    {
        id: 'daily-stack',
        title: 'Tecnologías que uso a diario',
        items: [
            { id: 'react', icon: FaReact, label: 'React' },
            { id: 'react-router', icon: SiReactrouter, label: 'React Router' },
            { id: 'tanstack-query', icon: SiTanstack, label: 'TanStack Query' },
            { id: 'html5', icon: FaHtml5, label: 'HTML5' },
            { id: 'css3', icon: FaCss3Alt, label: 'CSS3' },
            { id: 'javascript', icon: FaJsSquare, label: 'JavaScript' },
            { id: 'git', icon: FaGitAlt, label: 'Git' },
        ],
    },
    {
        id: 'tools',
        title: 'Herramientas',
        items: [
            { id: 'vs-code', icon: FaCode, label: 'VS Code' },
            { id: 'github', icon: FaGithub, label: 'GitHub' },
            { id: 'supabase', icon: SiSupabase, label: 'Supabase' },
            { id: 'vite', icon: SiVite, label: 'Vite' },
            { id: 'figma', icon: SiFigma, label: 'Figma' },
            { id: 'npm', icon: FaNpm, label: 'npm' },
            { id: 'lighthouse', icon: FaTachometerAlt, label: 'Lighthouse' },
            { id: 'devtools', icon: FaChrome, label: 'DevTools' },
        ],
    },
    {
        id: 'learning',
        title: 'En aprendizaje',
        items: [
            { id: 'testing', icon: FaFlask, label: 'Testing' },
            { id: 'typescript', icon: SiTypescript, label: 'TypeScript' },
        ],
    },
];

export default function AboutPage() {
    return (
        <section className="about-page">
            <div>
                <h2 className="about-page__title">Sobre mí</h2>
                <p className="about-page__description">
                    Soy diseñadora de formación y operadora de sistemas de profesión. Empecé en el diseño editorial y me formé en UX en bootcamps, pero quería entender cómo funcionan las interfaces por dentro y ser capaz de construirlas, así que di el salto al front-end.
                </p>
                <p className="about-page__description">
                    Hoy llevo a mi código la mentalidad del trabajo con sistemas: investigar, descartar causas paso a paso y documentar para que otros puedan continuar. Por eso mis proyectos tienen capas claras y la deuda técnica anotada, no escondida.
                </p>
                <p className="about-page__description">
                    Ahora construyo con React el Comparador de averías, una herramienta nacida de una tarea que conozco de primera mano.
                    <ButtonLink to="/proyectos/comparador-averias" ariaLabel="Ver proyecto Comparador de averías" variant="ghost">Ver proyecto </ButtonLink>
                </p>

            </div>

            <ul className="about-page__stack">
                {SECTIONS.map(({ sectionId, title, items }) => (
                    <li key={sectionId} className="about-page__stack-item">
                        <h3 className="about-page__subtitle">{title}</h3>
                        <ul className="about-page__chips-list">
                            {items.map(({ itemId, icon: Icon, label }) => (
                                <li className="about-page__chip-item" key={itemId}>
                                    <Chip icon={<Icon />} label={label} />
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </section>
    )
}