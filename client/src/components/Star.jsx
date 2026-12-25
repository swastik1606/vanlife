import React from "react"

export default function Star({starsClicked, number, onClick}) {

    return (
        <i onClick={onClick} className={`fa-star ${starsClicked>=number ? 'fa-solid' : 'fa-regular'}`} />
    )
}