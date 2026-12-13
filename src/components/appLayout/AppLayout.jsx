/*AppLayout.jsx*/
import { Outlet, useLocation } from "react-router"
import { ErrorBoundary } from "react-error-boundary"
import { ErrorFallback } from "../ui/feedback/ErrorFallback.jsx"
import { ConnectionBanner } from "../ui/feedback/ConnectionBanner.jsx"
import { PageFooter } from "./footer/PageFooter.jsx"
import { NavBar } from "./navBar/NavBar.jsx"
import { Sidebar } from "./sidebar/Sidebar.jsx"
import './AppLayout.css'


export function AppLayout() {
    const { pathname } = useLocation()

    return (
        <div className="layout">
            <NavBar />
            <ConnectionBanner />
            <div className="layout__body">
                <Sidebar  />
                <main className="layout__main">
                    <ErrorBoundary FallbackComponent={ErrorFallback} resetKeys={[pathname]}>
                        <Outlet />
                    </ErrorBoundary>
                </main>
            </div>
            <PageFooter />
        </div>
    )
}