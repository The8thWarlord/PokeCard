import { checkUserExist, insertUser } from "../model/userModel.js";
import { validateHash } from "../middlewares/HahserFiles.js";
import { hash } from "bcrypt";
// user login function--------------------------------------------------------
export async function fetchUser(req, res) {
    const { username, password } = req.body;
    try {
        const user = await checkUserExist(username);
        const hashedPassword = user.hashed_password;
        const isPasswordCorrect = await validateHash(password, hashedPassword);
        if (isPasswordCorrect) {
            res.status(200).json({
                message: "Login successful",
                data: user,
            });
        }
        else {
            res.status(404).json({
                message: "Wrong Password",
            });
        }
    }
    catch (error) {
        console.log(error);
        res.status(401).json({
            message: "some error",
            custom_error: error,
        });
    }
}
//user register function --------------------------------------------------------------
export async function registerUser(req, res, next) {
    const { username, password } = req.body;
    try {
        const result = await insertUser(username, password);
        const id = result.id;
        res.status(201).json({
            id: id,
            message: "user registered successfully",
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Registration failed",
            custom_error: error instanceof Error ? error.message : "unknown error",
        });
    }
    next();
}
//# sourceMappingURL=userController.js.map