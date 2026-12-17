import { Outlet } from "react-router-dom";
import React from "react";
import Header from './Header.jsx'
import Footer from "./Footer.jsx";

export default function Layout() {
    const [user, setUser] = React.useState(null)
    const [loading, setLoading] = React.useState(true)

    React.useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch('/api/auth/me')
                const data = await res.json()
                setUser(data)
            } catch (err) {
                console.log(err)
                setUser(null)
            } finally {
                setLoading(false)
            }
        }
        fetchUser()
    }, [])

    if (loading) return <div>Loading...</div>

    return (
        <>
            <Header data={user} />
            <Outlet context={{ user, setUser }} />
            <Footer />
        </>
    )
}