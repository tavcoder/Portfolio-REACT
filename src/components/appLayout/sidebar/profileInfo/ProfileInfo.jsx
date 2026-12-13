/*ProfileInfo.jsx*/
import { SocialLinks } from "../../socialLinks/SocialLinks.jsx"
import './ProfileInfo.css'

export function ProfileInfo() {
    return (
        <div className="profile-info">
            <h2 className="profile-info__name">Tania Arteaga</h2>
            <SocialLinks className="profile-info__links" />
        </div>
    )
}