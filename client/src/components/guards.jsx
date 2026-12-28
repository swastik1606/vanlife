import { Navigate, Outlet, useLocation, useOutletContext } from "react-router-dom"
import React from "react"

export function ProtectedRoute() {
    const ctx = useOutletContext()

    if (!ctx.user) {
        return <Navigate to='/login' replace />
    }

    return <Outlet context={ctx} />
}


export function PublicOnlyRoute() {
    const ctx = useOutletContext()

    if (ctx.user?.id) {
        return <Navigate to='/' replace />
    }

    return <Outlet context={ctx} />
}

export function HostOnlyRoute() {
    const { ctx, allReviews } = useOutletContext()
    const [errorMsg, setErrorMsg] = React.useState('')

    console.log('isHost:', ctx.user.isHost)

    if (!ctx.user.isHost) {
        return <Navigate to='/host' replace />
    }

    return <Outlet context={{ ctx, errorMsg, allReviews }} />
}