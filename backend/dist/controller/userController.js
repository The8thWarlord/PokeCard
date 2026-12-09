import { getUser } from "../model/userModel.js";
export async function fetchUser(req, res) {
    const { username } = req.body;
    try {
        const user = await getUser(username);
        console.log(user);
        if (user !== undefined) {
            res.status(200).json({
                message: "Data got sucessfully",
                data: user,
            });
        }
        else {
            res.status(500).json({
                message: "database error",
            });
        }
    }
    catch (error) {
        console.log(error);
        res.status(401).json({
            message: "some error",
            error: error,
        });
    }
}
//# sourceMappingURL=userController.js.map