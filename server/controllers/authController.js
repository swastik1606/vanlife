import bcrypt from 'bcrypt'
import validator from 'validator'
import sql from '../sql/db.js'

export async function regUser(req, res) {
    let { name, email, password } = req.body
    const pattern = /^[a-zA-Z0-9]{1,20}$/

    name = name.trim()

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Please enter all required fields!" })
    }

    if (!validator.isEmail(email)) {
        return res.status(400).json({ error: "Please enter a valid email!" })
    }

    if (!pattern.test(password)) {
        return res.status(400).json({ error: "Please ensure that your password is between 1 and 20 characters and only includes aplhanumeric characters!" })
    }

    try {
        const existing = await sql`select * from users where email=${email}`
        if (existing.length > 0) {
            return res.status(409).json({ error: "Email already exists, please use a new email or login!" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await sql`insert into users(name, email, password) values(${name}, ${email}, ${hashedPassword}) returning id`
        req.session.userId = newUser[0].id
        res.status(200).json({ message: "User registered!" })
    } catch (err) {
        res.status(400).json({ error: "There was an error while registering the user!" })
        console.log(err)
    }
}

export async function loginUser(req, res) {
    let { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ error: "Please enter all required fields!" })
    }

    try {
        const user = await sql`select * from users where email=${email}`

        if (user.length === 0) {
            return res.status(401).json({ error: "Invalid credentials!" })
        }

        const isValidPass = await bcrypt.compare(password, user[0].password)

        if (!isValidPass) {
            return res.status(401).json({ error: "Invalid Password!" })
        }

        req.session.userId = user[0].id
        res.status(200).json({ message: "User logged in!" })

    } catch (err) {
        res.status(400).json({ error: "There was an error while logging the user!" })
        console.log(err)
    }
}

export async function logoutUser(req, res) {
    if (!req.session.userId) {
        return res.status(401).json({ error: "You are not logged in!" })
    }

    req.session.destroy(() => {
        res.status(200).json({ message: "User logged out!" })
        console.log("user logged out!")
    })
}