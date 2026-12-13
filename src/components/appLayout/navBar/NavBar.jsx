/*NavBar.jsx*/
import { Avatar } from "../avatar/Avatar.jsx"
import { NavMenu } from "../navMenu/NavMenu.jsx"
import './NavBar.css'

export function NavBar() {
    return (
        <header className="navbar">
            <Avatar avatarSize='xl' />
            <NavMenu orientation="horizontal" />
        </header>
    )
}