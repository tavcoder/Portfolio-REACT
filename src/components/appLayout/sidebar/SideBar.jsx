/*Sidebar.jsx*/
import { Avatar } from "../avatar/Avatar.jsx"
import { ProfileInfo } from "./profileInfo/ProfileInfo.jsx"
import { NavMenu } from "../navMenu/NavMenu.jsx"
import './Sidebar.css'

export function Sidebar() {
    return (
        <aside className="sidebar">
            <Avatar avatarSize='xl' />
            <ProfileInfo />
            <NavMenu orientation="vertical" />
        </aside>
    )
}