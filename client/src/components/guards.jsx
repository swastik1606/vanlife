import { Navigate, Outlet, useLocation, useOutletContext } from "react-router-dom"
import React from "react"

export function ProtectedRoute() {
    const ctx = useOutletContext()
    const location = useLocation()

    if (!ctx.user) {
        return <Navigate to='/login' replace />
    }

    return <Outlet context={ctx} />
}


export function PublicOnlyRoute() {
    const ctx = useOutletContext()

    if (ctx.user?.user_id) {
        return <Navigate to='/' replace />
    }

    return <Outlet context={ctx} />
}

export function HostOnlyRoute() {
    const ctx = useOutletContext()
    const [errorMsg, setErrorMsg] = React.useState('')

    console.log('isHost:', ctx.user.isHost)

    if (!ctx.user.isHost) {
        return <Navigate to='/host' replace />
    }

    return <Outlet context={{ ctx, errorMsg }} />
}

// export function HostOnlyRoute() {
//     const ctx = useOutletContext()
//     const [isHost, setIsHost] = React.useState(null)
//     const [errorMsg, setErrorMsg] = React.useState('')

//     React.useEffect(() => {
//         const fetchHost = async () => {
//             try {
//                 const res = await fetch('/api/host/me')
//                 const data = await res.json()
//                 console.log(data.host_id ? true : null)
//                 setIsHost(data.host_id ? true : false)
//                 if (!res.ok) {
//                     setErrorMsg(data.error)
//                     setIsHost(null)
//                 }
//             } catch (err) {
//                 console.log(err)
//                 setIsHost(false)
//             }
//         }

//         fetchHost()
//     }, [])

//     console.log('isHost:', isHost)

//     if (isHost) return <div>Loading...</div>
//     if (!isHost) return <Navigate to='/host' replace />

//     return <Outlet context={{ ctx, errorMsg }} />
// }