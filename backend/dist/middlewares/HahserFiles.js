import bcrypt from "bcrypt";
import "dotenv/config";
const saltRounds = Number(process.env.SALT_ROUNDS);
export async function createCrypt(password) {
    const hash = await bcrypt.hash(password, saltRounds);
    return hash;
}
export async function validateHash(plainPassword, hashedPassword) {
    const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
    return isMatch;
}
//# sourceMappingURL=HahserFiles.js.map