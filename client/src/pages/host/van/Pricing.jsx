import { useOutletContext } from "react-router-dom"

export default function Pricing() {
    const { van } = useOutletContext()

    return (
        <p style={{margin: '0'}}><span style={{fontSize: "1.25rem"}}>${van.price}</span>/day</p>
    )
}