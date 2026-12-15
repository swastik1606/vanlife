import { Outlet } from "react-router-dom";
import React from "react";
import Header from './Header.jsx'
import Footer from "./Footer.jsx";

export default function Layout() {
    const [user, setUser] = React.useState(null)

    React.useEffect(() => {
        const fetchUser = async () => {
            const res = await fetch('/api/auth/me')
            const data = await res.json()
            setUser(data)
        }
        fetchUser()
    }, [])

    return (
        <>
            <Header data={user} />
            <Outlet context={{ user }} />
            <Footer />
        </>
    )
}