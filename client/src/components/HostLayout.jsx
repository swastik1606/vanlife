import { Outlet } from "react-router-dom";
import HostNav from "./HostNav.jsx";

export default function HostLayout() {
    return (
        <>
            <HostNav />
            <Outlet />
        </>
    )
}