import pool from '../config/db.js'

export async function createUser({name,email,passwordHash}) {

    const userSQL = `INSERT INTO users VALUES($1,$2,$3) RETURNING id,name,email,role,created_at`
    
    const results = pool.query(userSQL,[name,email,passwordHash])
    return results.row
}

export async function findUserByEmail(email) {
    const userEmailSQL = `SELECT * FROM users WHERE email =$1`
    const results = pool.query(userEmailSQL,[email])
    return results.rows[0]
    
}

export async function findUserById(id) {
    const userId = `SELECT id, name, email, role, created_at FROM users WHERE id = $1`
    const results = pool.query(userId,[id])
    return results.rows[0]
}