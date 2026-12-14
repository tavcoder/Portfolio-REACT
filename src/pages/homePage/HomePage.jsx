/*HomePage.jsx*/
import { ButtonLink } from '../../components/ui/buttonLink/ButtonLink.jsx';
import './HomePage.css'

export default function HomePage() {
    return (
        <section className="home-page">
            <h1 className="home-page__title">Hola, soy Tania - Front-End Developer</h1>
            <p className="home-page__description">Front-End Developer enfocada en JavaScript ES6+ y React. Experiencia construyendo SPAs, componentes reutilizables y aplicaciones interactivas a partir de proyectos propios. Background en diseño aplicado a UI, arquitectura de componentes y mantenibilidad. </p>
            <div className="home-page__actions">
                <ButtonLink
                    href="mailto:tarteagavillalona@gmail.com?subject=Contacto%20desde%20tu%20portfolio"
                    ariaLabel="Hablemos: enviar un email a Tania Arteaga"
                    variant="primary"
                >
                    Hablemos
                </ButtonLink>

                <ButtonLink
                    href="/CV_Tania_Arteaga_FrontEnd.pdf"
                    variant="secondary"
                    external
                >
                    Ver mi CV
                </ButtonLink>
            </div>
        </section>
    )
}