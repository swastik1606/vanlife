import React from "react"
import { Link } from "react-router-dom"
import VanList from "./components/VanList.jsx"

export default function Vans() {
    return (
        <div className="vans-page">
            <div className="top-div">
                <h1>Your listed vans</h1>
                <button id="create-van-btn"><Link to='/host/vans/create'>+ Create</Link></button>
            </div>
            <div className="vans-list">
                <VanList />
            </div>
        </div>
    )
}