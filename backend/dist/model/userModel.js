import { hash } from "bcrypt";
import pool from "../config/db.js";
import { createCrypt } from "../middlewares/HahserFiles.js";
export const checkUserExist = async (username) => {
    const result = await pool.query("SELECT * FROM Users where username = $1", [
        username,
    ]);
    if (result.rows.length === 0) {
        return undefined;
    }
    else {
        return result.rows[0];
    }
};
export const insertUser = async (username, password) => {
    const userExist = await checkUserExist(username);
    if (userExist !== undefined) {
        throw new Error("User already exists");
    }
    const hashed_password = await createCrypt(password);
    const result = await pool.query("INSERT INTO Users (username, hashed_password) VALUES ($1, $2) RETURNING id", [username, hashed_password]);
    if (result.rowCount === 0) {
        throw new Error("Error inserting in db");
    }
    return result.rows[0];
};
//# sourceMappingURL=userModel.js.map