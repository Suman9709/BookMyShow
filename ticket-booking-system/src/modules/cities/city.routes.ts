import type { FastifyInstance } from "fastify";
import { addCity, listAllCities, type CityBody } from "./city.controller.ts";

const cityRoutes = async (app: FastifyInstance) => {
    app.get("/cities", listAllCities);

    app.post<{ Body: CityBody }>("/admin/cities", {
        preHandler: [app.authenticate, app.authorizeAdmin],
        schema: {
            body: {
                type: "object",
                additionalProperties: false,
                required: ["name", "state"],
                properties: {
                    name: {
                        type: "string",
                        minLength: 1,
                        maxLength: 100,
                        pattern: "\\S",
                    },
                    state: {
                        type: "string",
                        minLength: 1,
                        maxLength: 100,
                        pattern: "\\S",
                    },
                },
            },
        },
    }, addCity);
};

export default cityRoutes;
