import React from "react"

export default function CreateVan() {
    const [errorTxt, setErrorTxt] = React.useState('')
    const [fileName, setFileName] = React.useState('')
    const [isDisabled, setIsDisabled] = React.useState(false)

    async function createVan(formData) {
        console.log(Object.fromEntries(formData))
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
    }

    function checkFileSize(e) {
        if (e.target.files[0]) {
            setFileName(e.target.files[0])
        }
        if (e.target.files[0].size > 4 * 1024 * 1024) {
            setErrorTxt('Image cannot be over 4MB!')
            setIsDisabled(true)
        }
    }

    return (
        <div className="create-van-div">
            <h1>Create a new van!</h1>
            <form action={createVan} id="create-van-form">
                <input type="text" name="name" id="name" placeholder="Enter a name" required />
                <div className="price-type-div">
                    <span>$<input type="number" name='price' id="price" placeholder="Price" required />/Day</span>
                    <select name="type" id="type" required>
                        <option selected disabled value=''>Choose a type</option>
                        <option value="luxury">Luxury</option>
                        <option value="simple">Simple</option>
                        <option value="rugged">Rugged</option>
                    </select>
                </div>
                <textarea name="description" id="description" placeholder="Enter a description" required></textarea>
                <select name="visibility" id="visibility" required>
                    <option selected disabled value=''>Choose visibility</option>
                    <option value='public'>Public</option>
                    <option value='private'>Private</option>
                </select>
                <div className="file-upload-div">
                    <label for='image'><i class="fa-solid fa-arrow-up-from-bracket"></i></label>
                    <label for='image'><span>Upload an image (4MB Max)</span></label>
                    <p id="file-name">{fileName.name}</p>
                    <input onChange={checkFileSize} accept="image/*" type="file" id="image" name="image" required></input>
                </div>
                <button id="submit-btn" disabled={isDisabled} type="submit">Submit</button>
            </form>
            <p>{errorTxt}</p>
        </div>
    )
}

// can add preview for currently uploaded img