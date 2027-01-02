import Fastify from "fastify";
import movieRoutes from "./modules/movies/movie.routes.ts";
import authRoutes from "./modules/auth/auth.routes.ts";
import prismaPlugin from "./plugins/prisma.ts";
import authPlugin from "./plugins/auth.ts";
import authenticatePlugin from "./plugins/authenticate.ts";
import authorizationPlugin from "./plugins/authorization.ts";
import adminRoutes from "./modules/admin/admin.route.ts";
import cityRoutes from "./modules/cities/city.routes.ts";
import cinemaHallRoutes from "./modules/cinemas/cinema.routes.ts";


const app = Fastify({
    logger: true
});
app.register(authPlugin);
app.register(prismaPlugin);
app.register(authenticatePlugin);
app.register(authorizationPlugin);


app.register(authRoutes, { prefix: "/api/v1/auth" });
app.register(adminRoutes, { prefix: "/api/v1/admin" });
app.register(cityRoutes, { prefix: "/api/v1" }); //city routes
app.register(cinemaHallRoutes, { prefix: "/api/v1/cinemas" });


app.get("/", async (request, reply) => {
    return {
        message: "Welcome to the Ticket Booking System"
    }
})
app.register(movieRoutes, { prefix: "/api/v1" });




export default app;
