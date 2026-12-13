import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router"
import "./SocialLinks.css"

export function SocialLinks({ className = '' }) {
    return (
        <nav className={`social-links ${className}`.trim()} aria-label="Redes sociales">
            
            <Link
                to="https://www.linkedin.com/in/taniaarteagavillalona"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
            >
                <FaLinkedin aria-hidden="true" />
            </Link>
            <Link
                to="https://github.com/tavcoder/Portfolio-REACT"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
            >
                <FaGithub aria-hidden="true" />
            </Link>
        </nav>
    )
}