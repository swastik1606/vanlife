import sql from './db.js'

async function createUsersTable() {
    try {
        await sql`
            create table if not exists users(
            id serial primary key,
            name text not null,
            email text unique not null,
            created_at timestamp default now()
    )`
    } catch (err) {
        console.log(err)
    } finally {
        await sql.end()
    }
}

createUsersTable()