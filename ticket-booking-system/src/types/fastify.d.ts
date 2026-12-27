// Make Prisma available through Fastify
// This tells TypeScript that your Fastify instance has a prisma property.
import 'fastify';
import { PrismaClient } from '@prisma/client';
import { Role } from "../../generated/prisma/client.ts";
import { FastifyReply, FastifyRequest } from 'fastify';


declare module 'fastify' {
    interface FastifyInstance {
        authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
        authorizeAdmin: (
            request: FastifyRequest,
            reply: FastifyReply) => Promise<void>;
        prisma: PrismaClient;
    }
}

interface JwtUser {
    id: number;
    name: string;
    email: string;
    role: Role;
}

declare module '@fastify/jwt' {
    interface FastifyJWT {
        payload: JwtUser;
        user: JwtUser;
    }

}

interface FastifyInstance {
    authorizeAdmin: (
        request: FastifyRequest,
        reply: FastifyReply

    ) => Promise<void>;
}