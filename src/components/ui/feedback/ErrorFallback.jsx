/*ErrorFallback.jsx*/
import { Button } from '../button/Button.jsx'
import './ErrorFallback.css'



export function ErrorFallback({ error, onRetry, compact = false }) {
    const message = compact ? "Something went wrong." : error.message || "Something went wrong.";
    return (
        <div role="alert" className="error-state">
            <p className="error-state__message">{message}</p>
            {onRetry && <Button type="button" onClick={onRetry}>Try again</Button>}
        </div>
    )
}