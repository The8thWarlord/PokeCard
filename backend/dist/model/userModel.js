import pool from "../config/db.js";
export const getUser = async (username) => {
    const result = await pool.query("SELECT * FROM Users where username = $1", [username]);
    console.log(result);
    if (result.rowCount !== 0)
        return result.rows;
    else {
        return undefined;
    }
};
//# sourceMappingURL=userModel.js.map