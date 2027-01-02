import type { FastifyReply, FastifyRequest } from "fastify";
import { createCity, getAllCities } from "./city.service.ts";

export interface CityBody {
    name: string;
    state: string;
}

const getPrismaCode = (error: unknown): string | undefined => {
    if (typeof error === "object" && error !== null && "code" in error) {
        const code = (error as { code?: unknown }).code;
        return typeof code === "string" ? code : undefined;
    }
    return undefined;
};

export const addCity = async (
    request: FastifyRequest<{ Body: CityBody }>,
    reply: FastifyReply,
) => {
    try {
        const city = await createCity(request.server, request.body);
        return reply.status(201).send({ message: "City added successfully", city });
    } catch (error) {
        if (getPrismaCode(error) === "P2002") {
            return reply.status(409).send({ message: "A city with this name and state already exists." });
        }
        request.log.error(error);
        return reply.status(500).send({ message: "Internal Server Error" });
    }
};

export const listAllCities = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const cities = await getAllCities(request.server);
        return reply.status(200).send({ cities });
    } catch (error) {
        request.log.error(error);
        return reply.status(500).send({ message: "Internal Server Error" });
    }
};
