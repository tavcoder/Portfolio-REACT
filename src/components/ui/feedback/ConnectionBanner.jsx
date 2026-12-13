/*ConnectionBanner.jsx*/
import { Button } from '../button/Button.jsx'
import './ConnectionBanner.css'

export function ConnectionBanner(status, retryAll) {


    return (
        <div role="status" className={`connection-banner connection-banner--${status}`}>
            <p className="connection-banner__text"></p>
            <Button type="button"
                onClick={() => retryAll()}>
                Try again
            </Button>
        </div>
    )
}