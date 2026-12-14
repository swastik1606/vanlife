import { Link } from "react-router-dom"

export default function About() {
    return (
        <div className="about-div">
            <img src="image 54.png" id="about-img" />
            <section className="about-content">
                <h1>Don’t squeeze in a sedan when you could relax in a van.</h1>
                <p>
                    Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
                    (Hitch costs extra 😉)
                </p>
                <p>
                    Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.
                </p>
                <div className="van-modal">
                    <h3>Your destination is waiting. <br />
                        Your van is ready.</h3>
                    <button><Link to='/vans'>Explore our vans</Link></button>
                </div>
            </section>
        </div>
    )
}