import React from "react"

export default function CreateVan() {
    const [errorTxt, setErrorTxt] = React.useState('')

    async function createVan(formData) {
        const res = await fetch('/api/vans/create', {
            method: "POST",
            body: formData
        })
        const data = await res.json()

        if (!res.ok) {
            return setErrorTxt(data.error)
        } else {
            setErrorTxt(data.message)
            return setTimeout(() => { window.location.href = '/host/vans' }, 2000)
        }

        console.log(data)
    }

    return (
        <div className="create-van-div">
            <h1>Create a new van!</h1>
            <form action={createVan} id="create-van-form">
                <input type="text" name="name" id="name" placeholder="Enter a name" />
                <select name="type" id="type">
                    <option selected disabled value=''>Choose a type</option>
                    <option value="luxury">Luxury</option>
                    <option value="simple">Simple</option>
                    <option value="rugged">Rugged</option>
                </select>
                <span>$<input type="number" name='price' id="price" placeholder="Enter a Price" />/Day</span>
                <textarea name="description" id="description" placeholder="Enter a description"></textarea>
                <select name="visibility" id="visibility">
                    <option selected disabled value=''>Choose visibility</option>
                    <option value='public'>Public</option>
                    <option value='private'>Private</option>
                </select>
                <input type="file" id="image" name="image"></input>
                <button type="submit">Submit</button>
            </form>
            <p>{errorTxt}</p>
        </div>
    )
}