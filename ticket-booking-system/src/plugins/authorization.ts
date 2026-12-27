import fp from 'fastify-plugin';
import type { FastifyReply, FastifyRequest } from 'fastify';


const authorizationPlugin = fp(async (app) => {
    app.decorate("authorizeAdmin", async (request: FastifyRequest, reply: FastifyReply) => {
        if (request.user.role !== 'ADMIN') {
            reply.status(403).send({
                message: "You are not authorized to access this resource"
            });
            return;
        }


    }
    );
});


export default authorizationPlugin;



// - Reads the user's role from the verified JWT.
// - If the role is ADMIN, the request continues.
// - If the role is CUSTOMER, the server returns 403 Forbidden.