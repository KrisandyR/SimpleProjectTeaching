import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import movieList from "../../constants/movies";
import MovieCard from "../../components/MovieCard/MovieCard";

interface Movie {
    title: string,
    posterUrl: string,
    description: string
}

const Movie = () => {

    const { title } = useParams<{ title: string }>();
    const [movie, setMovie] = useState<Movie | null>(null);

    useEffect(() => {
        const fetchMovieByTitle = () => {
           const titleQuery = title ?? "";
           if (titleQuery == "") return;

           const selectedMovie = movieList.find(
            movie => movie.title.toLowerCase() === titleQuery.toLowerCase()
           )

           setMovie(selectedMovie ?? null)
        }

        fetchMovieByTitle()
    }, [title])

    return <div>
        {(movie !== undefined && movie !== null) 
            ? <div>
                <MovieCard
                    title={movie.title}
                    posterUrl={movie.posterUrl}
                    description={movie.description}
                />
            </div>
            : <div>Movie not Found</div>
        }
    </div>
}

export default Movie