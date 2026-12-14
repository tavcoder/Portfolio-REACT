/*ButtonLink.jsx*/
import './ButtonLink.css'

export function ButtonLink({ href, children, ariaLabel, variant = "primary", external = false, }) {
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={ariaLabel}
            className={`button-link button-link--${variant}`}
        >
            {children}
        </a>
    )
}