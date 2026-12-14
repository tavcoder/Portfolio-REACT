/*Chip.jsx*/
import './Chip.css'

/**
 * Renders a labeled chip with a decorative icon.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.icon - Decorative icon shown before the label.
 * @param {string} props.label - Text displayed in the chip.
 * @param {string} [props.className=''] - Additional CSS class names.
 * @returns {JSX.Element}
 */
export function Chip({ icon, label, className = '' }) {
    return (
        <span className={`chip${className ? ` ${className}` : ''}`}>
            <span className="chip-icon" aria-hidden="true">{icon}</span>
            <span className="chip-label">{label}</span>
        </span>
    )
}