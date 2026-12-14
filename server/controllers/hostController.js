import sql from "../sql/db.js"

export async function regHost(req, res) {

    try {
        const user = await sql`select * from users where id=${req.session.user_id || 1}`
        if (!user) {
            console.log('not logged in!')
            return res.status(400).json({ error: "You need to login to become a host!" })
        }
        const isExisting = await sql`select * from hosts where user_id=${user[0].id}`
        if (isExisting) {
            return res.status(400).json({ message: "You are already registered as a host!" })
        }

        await sql`insert into hosts(name, email, user_id) values(${user[0].name}, ${user[0].email}, ${user[0].id})`
        return res.status(200).json({ message: "Registered as a host!" })

    } catch (err) {
        console.log(err)
        return res.status(400).json({ error: "There was an error while registering this user as a host!" })
    }
}

export async function getHost(req, res) {
    try {
        const host= await sql`select * from hosts where user_id=${req.session.user_id || 1}`
        if(!host){
            return res.status(400).json({error: "You need to register as a host first!"})
        }

        return res.status(200).json({name: host[0].name, host_id: host[0].host_id})

    } catch (err) {
        console.log(err)
        res.status(400).json({ error: "There was an error while fetching the host!" })
    }
}