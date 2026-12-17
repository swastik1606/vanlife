import React from "react"
import { useParams } from "react-router-dom"

export default function EditVan() {
    const [errorTxt, setErrorTxt] = React.useState('')
    const [fileName, setFileName] = React.useState('')
    const [hidePreview, setHidePreview] = React.useState(false)
    const [van, setVan] = React.useState([])
    const [isDisabled, setIsDisabled] = React.useState(false)
    const { id } = useParams()

    React.useEffect(() => {
        const fetchVanDetails = async () => {
            const res = await fetch(`/api/vans/${id}`)
            const data = await res.json()
            setVan(data[0])
        }

        fetchVanDetails()
    }, [])

    async function editVan(formData) {
        console.log(Object.fromEntries(formData))
        const res = await fetch(`/api/vans/edit/${id}`, {
            method: "PUT",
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
            setHidePreview(true)
        } else{
            setFileName('')
            setHidePreview(false)
        }
        if (e.target.files[0].size > 4 * 1024 * 1024) {
            setErrorTxt('Image cannot be over 4MB!')
            setIsDisabled(true)
        }
    }

    return (
        <div className="create-van-div">
            <h1>Edit {van.name}!</h1>
            <form action={editVan} id="create-van-form">
                <input type="text" name="name" id="name" placeholder="Enter a name" defaultValue={van.name} required />
                <div className="price-type-div">
                    <span>$<input type="number" name='price' id="price" placeholder="Price" defaultValue={van.price} required />/Day</span>
                    <select name="type" id="type" required>
                        <option disabled value=''>Choose a type</option>
                        <option selected={van.type === 'luxury' ? true : false} value="luxury">Luxury</option>
                        <option selected={van.type === 'simple' ? true : false} value="simple">Simple</option>
                        <option selected={van.type === 'rugged' ? true : false} value="rugged">Rugged</option>
                    </select>
                </div>
                <textarea name="description" id="description" placeholder="Enter a description" defaultValue={van.description} required></textarea>
                <select name="visibility" id="visibility" required>
                    <option disabled value=''>Choose visibility</option>
                    <option selected={van.type === 'public' ? true : false} value="public">Public</option>
                    <option selected={van.type === 'private' ? true : false} value="private">Private</option>
                </select>
                <div className="file-upload-div">
                    <label htmlFor='image'><i className="fa-solid fa-arrow-up-from-bracket"></i></label>
                    <label htmlFor='image'><span>Upload new image (4MB Max)</span></label>
                    {hidePreview ?
                        null :
                        <label htmlFor="image">
                            <div className="img-preview-div">
                                <img src={van.image_url} id="preview-img" />
                                <span>(preview)</span>
                            </div>
                        </label>
                    }
                    <p id="file-name">{fileName.name}</p>
                    <input onChange={checkFileSize} accept="image/*" type="file" id="image" name="new-image"></input>
                </div>
                <button id="submit-btn" disabled={isDisabled} type="submit">Submit</button>
            </form>
            <p>{errorTxt}</p>
        </div>
    )
}

// can add preview for currently uploaded img