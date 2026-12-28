import { useOutletContext } from "react-router-dom"

export default function Pricing() {
    const { van } = useOutletContext()

    return (
        <p>${van.price}/day</p>
    )
}