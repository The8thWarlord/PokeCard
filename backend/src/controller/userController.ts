import { getUser } from "../model/userModel.js";
import type { Response } from "express";
import type { UserAuthRequest } from "../types/definitionfile.js";

export async function fetchUser(req: UserAuthRequest, res: Response) {
  const {username} = req.body;

  try {
    const user = await getUser(username);
    console.log(user);

    if (user !== undefined) {
      res.status(200).json({
        message: "Data got sucessfully",
        data: user,
      });
    } else {
      res.status(404).json({
        message: "user not found",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(401).json({
      message: "some error",
      error: error,
    });
  }
}
