import bcrypt from 'bcrypt';
import prisma from "../utils/prisma.js";
import { generateToken } from '../utils/jwt.js';

export const registerUser = async data => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data: {
            email: data.email,
            password: hashedPassword,
            name: data.name
        }
    });

    return user;
};

export const loginUser = async data => {
    const user = await prisma.user.findUnique({
        where: {
            email: data.email
        }
    });

    if (!user) throw new Error("Invalid Credentials");

    const isMatch = await bcrypt.compare(data.password, user.password);
    if(!isMatch) throw new Error("Invalid Credentials");

    const token = generateToken(user.id);
    return token;
}