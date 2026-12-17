import { Link } from "react-router-dom"

export default function NotFound() {
    return (
        <div className="not-found-page">
            <h2>Sorry the page you were looking for was not found!</h2>
            <button><Link to='/'>Return to Home</Link></button>
        </div>
    )
}