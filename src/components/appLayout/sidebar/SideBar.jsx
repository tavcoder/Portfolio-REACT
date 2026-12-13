/*SideBar.jsx*/
import { Avatar } from "../avatar/Avatar.jsx"
import { ProfileInfo } from "./profileInfo/ProfileInfo.jsx"
import { NavMenu } from "../navMenu/NavMenu.jsx"
import './SideBar.css'

export function SideBar() {
    return (
        <aside className="sidebar">
            <Avatar avatarSize='sm' />
            <ProfileInfo />
            <NavMenu orientation="vertical" />
        </aside>
    )
}