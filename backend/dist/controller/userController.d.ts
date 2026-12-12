import type { NextFunction, Response } from "express";
import type { userAuth } from "../types/definitionfile.js";
export declare function fetchUser(req: userAuth, res: Response): Promise<void>;
export declare function registerUser(req: userAuth, res: Response, next: NextFunction): Promise<void>;
//# sourceMappingURL=userController.d.ts.map