/*ButtonLink.jsx*/
import './ButtonLink.css'

/**
 * Renders a styled link with button appearance.
 *
 * @param {Object} props
 * @param {string} props.href - Destination URL.
 * @param {React.ReactNode} props.children - Link content.
 * @param {string} [props.ariaLabel] - Accessible label for the link.
 * @param {'primary' | 'secondary'} [props.variant='primary'] - Visual style.
 * @param {boolean} [props.external=false] - Opens the destination in a new tab.
 * @returns {JSX.Element}
 */
export function ButtonLink({ href, children, ariaLabel, variant = "primary", external = false }) {
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={ariaLabel}
            className={`button-link button-link--${variant}`}
        >
            {children}

            {external && (
                <span className="sr-only">
                    (se abre en una pestaña nueva)
                </span>
            )}
        </a>

    )
}