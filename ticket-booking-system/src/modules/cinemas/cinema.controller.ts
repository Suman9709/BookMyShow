import type { FastifyReply, FastifyRequest } from "fastify";
import {
    createCinemaHall,
    deleteCinemaHall,
    getAllCinemaHalls,
    updateCinemaHall,
} from "./cinema.service.ts";

export interface CreateCinemaHallBody {
    name: string;
    address: string;
    cityId: number;
}

export interface UpdateCinemaHallBody {
    name?: string;
    address?: string;
    cityId?: number;
}

interface CinemaHallParams {
    id: string;
}

const getPrismaCode = (error: unknown): string | undefined => {
    if (typeof error === "object" && error !== null && "code" in error) {
        const code = (error as { code?: unknown }).code;
        return typeof code === "string" ? code : undefined;
    }
    return undefined;
};

const handleCinemaError = (
    error: unknown,
    request: FastifyRequest,
    reply: FastifyReply,
) => {
    const code = getPrismaCode(error);

    if (code === "P2002") {
        return reply.status(409).send({ message: "A cinema hall with these details already exists." });
    }
    if (code === "P2003") {
        return reply.status(400).send({ message: "Invalid cityId or the cinema hall has related records." });
    }
    if (code === "P2025") {
        return reply.status(404).send({ message: "Cinema hall not found." });
    }

    request.log.error(error);
    return reply.status(500).send({ message: "Internal Server Error" });
};

export const addCinemaHall = async (
    request: FastifyRequest<{ Body: CreateCinemaHallBody }>,
    reply: FastifyReply,
) => {
    try {
        const cinemaHall = await createCinemaHall(request.server, request.body);
        return reply.status(201).send({ message: "Cinema hall added successfully", cinemaHall });
    } catch (error) {
        return handleCinemaError(error, request, reply);
    }
};

export const getCinemaHalls = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const cinemaHalls = await getAllCinemaHalls(request.server);
        return reply.status(200).send({ message: "Cinema halls fetched successfully", data: cinemaHalls });
    } catch (error) {
        return handleCinemaError(error, request, reply);
    }
};

export const updateCinemaHallDetail = async (
    request: FastifyRequest<{ Params: CinemaHallParams; Body: UpdateCinemaHallBody }>,
    reply: FastifyReply,
) => {
    try {
        const cinemaHall = await updateCinemaHall(
            request.server,
            Number(request.params.id),
            request.body,
        );
        return reply.status(200).send({ message: "Cinema hall updated successfully", data: cinemaHall });
    } catch (error) {
        return handleCinemaError(error, request, reply);
    }
};

export const deleteCinemaHallDetail = async (
    request: FastifyRequest<{ Params: CinemaHallParams }>,
    reply: FastifyReply,
) => {
    try {
        const cinemaHall = await deleteCinemaHall(request.server, Number(request.params.id));
        return reply.status(200).send({ message: "Cinema hall deleted successfully", data: cinemaHall });
    } catch (error) {
        return handleCinemaError(error, request, reply);
    }
};
