/*NavMenu.jsx*/
import { NavLink } from 'react-router'
import './NavMenu.css'

const NAV_LINKS = [
    { to: '/home', label: 'Inicio' },
    { to: '/about', label: 'Sobre mí' },
    { to: '/projects', label: 'Proyectos' },
    { to: '/studies', label: 'Estudios' },
];

export function NavMenu({ orientation = "horizontal" }) {

    const navItems = NAV_LINKS.map(({ to, label }) => (
        <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
                `nav-menu__link 
                ${isActive ? 'nav-menu__link--active' : ''} 
                nav-menu__link--${orientation}`
            }
        >
            {label}
        </NavLink>
    ));

    return (
        <nav className={`nav-menu nav-menu--${orientation}`}>
            {navItems}
        </nav>
    );
}
