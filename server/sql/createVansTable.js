import sql from './db.js'

async function createVansTable() {
    try {
        await sql`
        create table if not exists vans(
            van_id serial primary key,
            name text not null,
            price int not null,
            description text not null,
            imageUrl text not null,
            imagePublicUrl text not null,
            type text not null,
            host_id int references hosts(host_id) 
        )
        `
    } catch (err) {
        console.log(err)
    } finally {
        await sql.end()
    }
}

createVansTable()