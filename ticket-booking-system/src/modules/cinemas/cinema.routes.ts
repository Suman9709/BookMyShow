import type { FastifyInstance } from "fastify";
import {
    addCinemaHall,
    deleteCinemaHallDetail,
    getCinemaHalls,
    updateCinemaHallDetail,
    type CreateCinemaHallBody,
    type UpdateCinemaHallBody,
} from "./cinema.controller.ts";

const cinemaHallRoutes = async (app: FastifyInstance) => {
    app.get("/", getCinemaHalls);

    app.post<{ Body: CreateCinemaHallBody }>("/", {
        preHandler: [app.authenticate, app.authorizeAdmin],
        schema: {
            body: {
                type: "object",
                additionalProperties: false,
                required: ["name", "address", "cityId"],
                properties: {
                    name: { type: "string", minLength: 1, maxLength: 100, pattern: "\\S" },
                    address: { type: "string", minLength: 1, maxLength: 200, pattern: "\\S" },
                    cityId: { type: "integer", minimum: 1 },
                },
            },
        },
    }, addCinemaHall);

    app.patch<{ Params: { id: string }; Body: UpdateCinemaHallBody }>("/:id", {
        preHandler: [app.authenticate, app.authorizeAdmin],
        schema: {
            params: {
                type: "object",
                required: ["id"],
                properties: { id: { type: "string", pattern: "^[1-9]\\d*$" } },
            },
            body: {
                type: "object",
                additionalProperties: false,
                minProperties: 1,
                properties: {
                    name: { type: "string", minLength: 1, maxLength: 100, pattern: "\\S" },
                    address: { type: "string", minLength: 1, maxLength: 200, pattern: "\\S" },
                    cityId: { type: "integer", minimum: 1 },
                },
            },
        },
    }, updateCinemaHallDetail);

    app.delete<{ Params: { id: string } }>("/:id", {
        preHandler: [app.authenticate, app.authorizeAdmin],
        schema: {
            params: {
                type: "object",
                required: ["id"],
                properties: { id: { type: "string", pattern: "^[1-9]\\d*$" } },
            },
        },
    }, deleteCinemaHallDetail);
};

export default cinemaHallRoutes;
