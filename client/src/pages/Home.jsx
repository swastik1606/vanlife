import { Link } from "react-router-dom"

export default function Home() {

    return (
        <div className="home-div">
            <h3>You got the travel plans, we got the travel vans.</h3>
            <p>Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.</p>
            <button><Link to='/vans'>Find your van</Link></button>
        </div>
    )
}