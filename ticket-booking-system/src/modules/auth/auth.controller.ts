import type { FastifyReply, FastifyRequest } from "fastify";
import { registerUser, loginUser } from "./auth.service.ts";


interface RegisterBody {
    name: string,
    email: string,
    password: string
};
interface LoginBody {
    email: string,
    password: string
}
export const register = async (request: FastifyRequest<{ Body: RegisterBody }>, reply: FastifyReply) => {
    try {
        const user = await registerUser(request.server, request.body);

        return reply.status(201).send({
            message: "User registered successfully",
            user
        })
    }
    catch (error) {
        if (error instanceof Error && error.message === "User already exists with this email") {
            return reply.status(409).send({ message: error.message });

        }
        request.log.error(error);
        return reply.status(500).send({
            message: "Internal Server Error"
        })
    }
}

export const login = async (request: FastifyRequest<{ Body: LoginBody }>, reply: FastifyReply) => {
    try {
        const user = await loginUser(request.server, request.body);
        const token = request.server.jwt.sign({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }, {
            expiresIn: "1h"
        });
        reply.setCookie("access_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 3600
        });
        return reply.send({
            message: "User logged in successfully",
            user,
        });

    }
    catch (error) {
        if (error instanceof Error && (error.message === "Invalid email entered" || error.message === "Invalid password entered")) {
            return reply.status(401).send({ message: error.message });
        }
        request.log.error(error);
        return reply.status(500).send({
            message: "Internal Server Error"
        });
    }

}

export const getMe = async (request: FastifyRequest, reply: FastifyReply) => {
    const user = await request.server.prisma.user.findUnique({
        where: {
            id: request.user.id
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,

        }
    })
    if (!user) {
        return reply.status(404).send({ message: "User not found" })
    }
    return reply.send({
        message: "User fetched successfully",
        user
    })
}

export const logout = async (request: FastifyRequest, reply: FastifyReply) => {
    reply.clearCookie("access_token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    });
    return reply.send({
        message: "User logged out successfully"
    });
}