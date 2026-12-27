const movies = [
    { id: 1, name: "Ramayan", genre: "Drama" },
    { id: 2, name: "Dhurandhar", genre: "Action" },
    { id: 3, name: "Robot 2.0", genre: "Sci-Fi" }
];

export const getAllMovies = async()=>{
    return movies;
}

export const getMovieById = async(id:number)=>{
    console.log("type of id:",typeof id);
    return movies.find((movie)=>movie.id === id); 
}