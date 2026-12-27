import type{ FastifyInstance } from "fastify";

const adminRoutes = async (app: FastifyInstance) => {

    app.get(
        "/dashboard",
        {
            preHandler: [
                app.authenticate,
                app.authorizeAdmin
            ]
        },
        async (request, reply) => {
            return reply.send({
                message: "Welcome to Admin Dashboard",
                role: request.user.role
            });
        }
    );

};

export default adminRoutes;