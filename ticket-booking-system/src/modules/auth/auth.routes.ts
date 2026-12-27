import type { FastifyInstance } from "fastify";
import { login, register, getMe, logout } from "./auth.controller.ts";


async function authRoutes(app: FastifyInstance) {
    app.post("/register", {
        schema: {
            body: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                    name: {
                        type: "string",
                        minLength: 3,
                        maxLength: 50
                    },
                    email: {
                        type: "string",
                        format: "email"
                    },
                    password: {
                        type: "string",
                        minLength: 8
                    }
                }
            }
        }
    }, register);

    app.post("/login", {
        schema: {
            body: {
                type: "object",
                required: ["email", "password"],
                properties: {
                    email: {
                        type: "string",
                        format: "email"
                    },
                    password: {
                        type: "string",
                        minLength: 8
                    }
                }
            }

        }
    }, login)
    app.get("/me", {preHandler:[app.authenticate]}, getMe);
    app.post("/logout", {preHandler:[app.authenticate]}, logout);
}

export default authRoutes;