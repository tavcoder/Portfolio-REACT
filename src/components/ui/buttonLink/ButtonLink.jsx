/*ButtonLink.jsx*/
import { Link } from 'react-router';
import './ButtonLink.css'

/**
 * Renders a styled link with button appearance.
 *
 * @param {Object} props
 * @param {string} [props.to] - Internal route; use instead of `href`.
 * @param {string} [props.href] - Link URL; use instead of `to`.
 * @param {React.ReactNode} props.children - Link content.
 * @param {string} [props.ariaLabel] - Accessible label for the link.
 * @param {'primary' | 'secondary' | 'ghost'} [props.variant='primary'] - Visual style.
 * @param {boolean} [props.external=false] - Opens an `href` destination in a new tab.
 * @returns {JSX.Element}
 */
export function ButtonLink({
    to,
    href,
    children,
    ariaLabel,
    variant = "primary",
    external = false,
}) {
    const hasTo = to !== undefined && to !== null;
    const hasHref = href !== undefined && href !== null;

    if (hasTo === hasHref) {
        throw new Error('ButtonLink requires exactly one of "to" or "href".');
    }

    if (external && hasTo) {
        throw new Error('The "external" prop can only be used with "href".');
    }

    const className = `button-link button-link--${variant}`;

    if (hasTo) {
        return (
            <Link to={to} aria-label={ariaLabel} className={className}>
                {children}
            </Link>
        );
    }

    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={ariaLabel}
            className={className}
        >
            {children}
            {external && (
                <span className="sr-only">
                    (se abre en una pestaña nueva)
                </span>
            )}
        </a>
    );
}