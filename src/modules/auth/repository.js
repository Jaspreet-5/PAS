import { pool } from "../../config/db";

export const findByRollNoAndEmail = async (email , rollNo) => {

    const query = `
        SELECT id, email, roll_no
        FROM students
        WHERE roll_no = $1 OR email = $2
    `;

    const {rows} = await pool.query(query, [rollNo, email]);
    return rows[0] ?? null;
}

export const createStudent = async (name, email, rollNo, hashPassword) => {

    const query = `
    INSERT INTO students (name, email, rollNo, hash_password)
    VALUES ($1, $2, $3, $4)
    `

    const result = await pool.query(query, [name , email, rollNo, hashPassword]);

    return result.rowCount;
}


export const findByRollNo = async (rollNo) => {
    
    const query = `
        SELECT * FROM student
        WHERE roll_no = $1
    `
    const {rows} = await pool.query(query, [rollNo]);
    return rows[0] ?? null;

}