import { v2 as cloudinary } from 'cloudinary'
import sql from '../sql/db.js'
import { stripe } from '../server.js'

export async function createVan(req, res) {
    let { name, type, price, description, visibility } = req.body
    name = name.trim()

    if (!name || !type || !price || !description || !visibility) {
        return res.status(400).json({ error: "Please fill all required fields" })
    }

    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to create a van!" })
        }

        const host = await sql`select * from hosts where user_id=${req.session.userId}`
        if (host.length === 0) {
            return res.status(401).json({ error: "You need to be a host to create a van!" })
        }

        let imageUrl
        let imagePublicUrl

        try {
            const file = req.file
            if (!file) {
                return res.status(400).json({ error: "Image is required!" })
            }

            if (file.size > 4 * 1024 * 1024) {
                return res.status(400).json({ error: "Image cannot be over 4MB!" })
            }

            const dataURI = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`
            const result = await cloudinary.uploader.upload(dataURI)
            imageUrl = result.secure_url
            imagePublicUrl = result.secure_url

            console.log(imageUrl)

        } catch (err) {
            console.log(err)
            return res.status(400).json({ error: "There was an error while uploading your image to our servers!" })
        }

        await sql`insert into vans(name, type, price, description, visibility, image_url, image_public_url, host_id)
        values(${name}, ${type}, ${price}, ${description}, ${visibility}, ${imageUrl}, ${imagePublicUrl}, ${host[0].host_id})
        `
        return res.status(200).json({ message: "Your van has been listed!" })

    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while creating your van!" })
    }
}

export async function editVan(req, res) {
    let { name, type, price, description, visibility } = req.body
    name = name.trim()
    const { id } = req.params
    console.log(name, type, price, description.slice(0, 10), visibility, id)

    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to edit a van!" })
        }
        const host = await sql`select * from hosts where user_id=${req.session.userId}`
        if (host.length === 0) {
            return res.status(401).json({ error: "You need to be a host to edit your van!" })
        }
        const van = await sql`select * from vans where van_id=${id}`
        if (van.length === 0) {
            return res.status(400).json({ error: "The van you're trying to edit could not be found!" })
        }
        if (van.host_id != host.host_id) {
            return res.status(401).json({ error: "You cannot edit this van!" })
        }

        if (req.file) {
            let imageUrl
            let imagePublicUrl

            try {
                const file = req.file
                if (!file) {
                    return res.status(400).json({ error: "You need to upload atleast one image" })
                }
                if (file.size > 4 * 1024 * 1024) {
                    return res.status(400).json({ error: "File size shouldn't exceed 4MB" })
                }

                const dataURI = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`
                const result = await cloudinary.uploader.upload(dataURI)
                imageUrl = result.secure_url
                imagePublicUrl = result.secure_url


            } catch (err) {
                console.log(err)
                return res.status(400).json({ error: "There was an error while uploading the image to cloudinary" })
            }
            await sql`update vans set name=${name}, type=${type}, price=${price}, description=${description}, 
            visibility=${visibility}, image_url=${imageUrl}, image_public_url=${imagePublicUrl} where van_id=${id}`

            return res.status(200).json({ message: "Van listing updated with image!" })
        } else {
            await sql`update vans set name=${name}, type=${type}, price=${price}, description=${description}, 
            visibility=${visibility} where van_id=${id}`

            return res.status(200).json({ message: "Van listing updated!" })
        }

    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while editing your van!" })
    }
}

export async function delistVan(req, res) {
    const { id } = req.params

    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to delist vans!" })
        }

        const host = await sql`select * from hosts where user_id=${req.session.userId}`
        if (host.length === 0) {
            return res.status(401).json({ error: "You need to be a host first!" })
        }

        const van = await sql`select * from vans where van_id=${id} and host_id=${host[0].host_id}`
        if (van.length === 0) {
            return res.status(401).json({ error: "Couldn't find the van you want to delist!" })
        }

        const isRented = await sql`select user_id from vans where van_id=${van[0].van_id}`
        if (isRented[0].user_id) {
            return res.status(401).json({ error: "This van is currently rented, you need to contact the client before delisting!" })
        }

        await sql`delete from vans where van_id=${id} and host_id=${host[0].host_id}`
        return res.status(200).json({ message: "Van deleted!" })

    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while delisting your van!" })
    }
}

export async function getHostVans(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to access host vans!" })
        }
        const host = await sql`select * from hosts where user_id=${req.session.userId}`
        if (host.length === 0) {
            return res.status(401).json({ error: "You need to be a host to inspect your vans!" })
        }

        const vans = await sql`select * from vans where host_id=${host[0].host_id}`
        return res.status(200).json(vans)

    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: 'There was an error while fetching host vans!' })
    }
}

export async function getVans(req, res) {
    const { type } = req.query
    try {
        let vans
        if (type) {
            vans = await sql`select * from vans where visibility='public' and type=${type}`
        } else {
            vans = await sql`select * from vans where visibility='public'`
        }
        return res.status(200).json(vans)
    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while fetching all vans!" })
    }
}

export async function getSingleVan(req, res) {
    const { id } = req.params

    try {
        const van = await sql`select * from vans where van_id=${id}`
        if (van.length === 0) {
            return res.status(404).json({ error: "The van you're trying to find couldn't be found!" })
        }
        return res.status(200).json(van)
    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: `There was an error while fetching van ${id}` })
    }
}

export async function rentVan(req, res) {
    const { id } = req.params
    const date = new Date().toISOString().slice(0, 10)

    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to rent vans!" })
        }
        const van = await sql`select * from vans where van_id=${id}`
        if (van.length === 0) {
            return res.status(404).json({ error: "The van you're trying to rent could not be found!" })
        }
        if (van[0].user_id) {
            console.log('activate')
            return res.status(400).json({ error: "This van has already been rented, please wait for it become available before trying to rent it!" })
        }
        const host = await sql`select * from hosts where user_id=${req.session.userId}`
        if (host[0].host_id === van[0].host_id) {
            return res.status(401).json({ error: "You can't rent your own van!" })
        }
        await sql`update vans set user_id=${req.session.userId}, rent_date=${date} where van_id=${id}`
        return res.status(200).json({ message: "Van rented!" })
    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while renting this van!" })
    }
}

export async function getRentedVans(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to view rented vans!" })
        }
        const vans = await sql`select * from vans where user_id=${req.session.userId}`
        return res.status(200).json(vans)
    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while getting all rented vans!" })
    }
}

export async function payVanRent(req, res) {
    const { amount, name, id } = req.body

    if (!req.session.userId) {
        return res.status(401).json({ error: "You need to be logged in to pay van rent!" })
    }

    try {
        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            line_items: [{
                price_data: {
                    currency: "usd",
                    product_data: { name: name },
                    unit_amount: amount * 100,
                },
                quantity: 1,
            }],
            success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}&van_id=${id}`,
            cancel_url: `${process.env.CLIENT_URL}/cancel`,
        })
        res.status(200).json({ url: session.url })
    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while making payment!" })
    }
}

export async function giveVanReview(req, res) {
    const { rating, text } = req.body
    const { id, sessionId } = req.params

    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to review vans!" })
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId)

        if (session.payment_status === 'paid') {
            try {

                const van = await sql`select * from vans where user_id=${req.session.userId} and van_id=${id}`

                if (van.length === 0) {
                    return res.status(404).json({ error: "The van you're trying to rate couldn't be found!" })
                }

                const user = await sql`select * from users where id=${req.session.userId}`

                const date = new Date()

                const month = date.toLocaleDateString('en-US', { month: 'long' })
                const day = date.getDate()
                const year = date.getFullYear()

                const newReview = { rating: rating, text: text, name: user[0].name, date: `${month} ${day}, ${year}` }

                const result = await sql`update vans 
                set reviews = COALESCE(reviews, '[]'::jsonb) || ${newReview}::jsonb 
                where van_id=${id}
                returning host_id`

                if (!result[0].host_id) {
                    throw new Error
                }

                return res.status(200).json({ message: "Review registered!" })

            } catch (err) {
                console.log(err)
                return res.status(400).json({ error: "There was an error while registring user rating for van!" })
            }

        }
    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an erro while fetching the session for your review!" })
    }
}

export async function getVanReviews(req, res) {
    const { id } = req.params

    try {
        const vanRatings = await sql`select reviews from vans where van_id=${id}`

        return res.status(200).json(vanRatings)
    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while fetching van ratings!" })
    }
}

export async function getHostReviews(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to view host ratings!" })
        }
        const host = await sql`select * from hosts where user_id=${req.session.userId}`
        const hostRatings = await sql`select reviews from vans where host_id=${host[0].host_id} and reviews is not null and reviews!= 'null'::jsonb`

        return res.status(200).json(hostRatings)
    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while fetching van ratings!" })
    }
}

export async function releaseVan(req, res) {
    const { id, sessionId } = req.params

    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in to release vans!" })
        }
        const session = await stripe.checkout.sessions.retrieve(sessionId)

        if (session.payment_status === 'paid') {
            try {
                if (!id || !sessionId) {
                    return res.status(400).json({ error: "Please ensure that you are not on the correct path!" })
                }
                const van = await sql`select * from vans where van_id=${id} and user_id=${req.session.userId}`
                if (van.length === 0) {
                    return res.status(400).json({ error: "You cannot pay rent for this van!" })
                }
                await sql`update vans set user_id=NULL, rent_date=NULL where van_id=${id} and user_id=${req.session.userId}`
                return res.status(200).json({ message: "Van released!" })
            } catch (err) {
                console.log(err)
                return res.status(400).json({ error: "There was an error while releasing your van!" })
            }
        }

    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while fetching session!" })
    }

}