import { useOutletContext } from "react-router-dom"

export default function Photos() {
    const { van } = useOutletContext()
    return (
        <img style={{width: '30%'}} src={van.image_url} />
    )
}