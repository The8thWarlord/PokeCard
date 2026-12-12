import type { Request } from "express";
export interface userAuth extends Request {
    username?: string;
    password?: string;
}
export interface UserParameters {
    id: Number;
    username: string;
    password: string;
}
//# sourceMappingURL=definitionfile.d.ts.map