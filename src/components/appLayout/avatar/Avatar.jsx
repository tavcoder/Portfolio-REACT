/*Avatar.jsx*/
import './Avatar.css'

export function Avatar({ className = '', avatarSize = 'sm' }) {
    return (
        <div className={`${className} avatar avatar--${avatarSize}`.trim()}>
            <span
                className="avatar__image avatar__image--placeholder"
                role="img"
                aria-label="Profile Picture"
            />
        </div>
    )
}