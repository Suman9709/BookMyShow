import type{FastifyInstance} from "fastify";

interface MovieData{
    name: string;
    genre: string;
    addreess: string;
}



export const createMovie = async(app:FastifyInstance, data:{})=>{}


// export const getAllMovies = async()=>{
    
// }

// export const getMovieById = async()=>{
    
// }