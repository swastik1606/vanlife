import sql from "../sql/db.js"

export async function regHost(req, res) {

    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in before you can become a host!" })
        }
        const user = await sql`select * from users where id=${req.session.userId}`
        if (!user) {
            return res.status(404).json({ error: "Your account does not exist!" })
        }
        const isExisting = await sql`select * from hosts where user_id=${user[0].id}`
        if (isExisting.length>0) {
            return res.status(409).json({ message: "You are already registered as a host!" })
        }
        console.log(user)

        await sql`insert into hosts(name, email, user_id) values(${user[0].name}, ${user[0].email}, ${user[0].id})`
        return res.status(200).json({ message: "Registered as a host!" })

    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while registering this user as a host!" })
    }
}

export async function getHost(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: "You need to be logged in!" })
        }
        const host = await sql`select * from hosts where user_id=${req.session.userId}`
        if (host.length===0) {
            return res.status(400).json({ error: "You need to register as a host first!" })
        }

        return res.status(200).json({ name: host[0].name, host_id: host[0].host_id, user_id:host[0].user_id })

    } catch (err) {
        console.log(err)
        res.status(400).json({ error: "There was an error while fetching the host!" })
    }
}