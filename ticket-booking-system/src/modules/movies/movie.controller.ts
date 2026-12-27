import type { FastifyReply, FastifyRequest } from "fastify";
import { getAllMovies, getMovieById } from "./movie.service.ts";


 const getAllMovie = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const movies = await getAllMovies();
        return reply.status(200).send(movies);
    }
    catch (error) {
        return reply.status(500).send({ message: "Internal Server Error" });
    }
}

 const getMoviebyId = async (request: FastifyRequest<{ Params: { id: number } }>, reply: FastifyReply) => {
    try {

        const movie = await getMovieById(request.params.id);
        if (!movie) {
            return reply.status(404).send({
                message: "No movie found",
            })
        }
        return reply.send(movie);
    }
    catch (error) {
        return reply.status(500).send({ message: "Internal Server Error" });
    }
}



const createMovie = async (request: any, reply: any): Promise<void> => {
    try {
        const { name } = request.body;
        if (!name) {
            reply.status(400).send({ message: "Movie name is required" });
        }
        return reply.status(201)
            .send({ message: `Movie ${name} created successfully` });
    }
    catch (error) {
        reply.status(500).send({ message: "Internal Server Error" });
    }
}


export default {
    createMovie,
    getAllMovie,
    getMoviebyId
}