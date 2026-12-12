import bcrypt from "bcrypt";
import "dotenv/config";

const saltRounds : number = Number(process.env.SALT_ROUNDS);

export async function createCrypt(password : string){
    const hash = await bcrypt.hash(password, saltRounds);

    return hash;
}

export async function validateHash(plainPassword : string, hashedPassword : string) {

    const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
    return isMatch;
}