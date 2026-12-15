import { Outlet, useOutletContext } from "react-router-dom";
import HostNav from "./HostNav.jsx";

export default function HostLayout() {
    const context = useOutletContext()
    return (
        <>
            <HostNav />
            <Outlet context={context} />
        </>
    )
}