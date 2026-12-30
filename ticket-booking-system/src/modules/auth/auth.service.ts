import bcrypt from "bcryptjs";
import type { FastifyInstance } from "fastify";

interface RegisterUser {
    name: string,
    email: string,
    password: string
}

export const registerUser = async (app: FastifyInstance, userData: RegisterUser) => {
    const { name, email, password } = userData;

    // check wheater this user exist using the email
    // if not then hash the password and store the user in the database
    // save user in databse

    if (!name || !email || !password) {
        throw new Error("Name, email and password are required");
    }
    const existingUser = await app.prisma.user.findUnique({
        where: { email }
    });
    if (existingUser) {
        throw new Error("User already exists with this email");
    }
    const hashedPaasword = await bcrypt.hash(password, 10);

    const user = await app.prisma.user.create({
        data: {
            name,
            email,
            password: hashedPaasword
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
        }
    })
    return user;
}

export const loginUser = async (app: FastifyInstance, data: { email: string, password: string }) => {
    const user = await app.prisma.user.findUnique({
        where: { email: data.email },
    });
    if (!user) {
        throw new Error("Invalid email or password entered");
    }
    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
        throw new Error("Invalid email or password entered");
    }
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
    }

}


