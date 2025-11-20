import { useEffect, useState } from "react";
import movieList from "../../constants/movies";
import MovieCard from "../../components/MovieCard/MovieCard";
import './Dashboard.css'
import { useNavigate } from "react-router-dom";

interface Movie {
    title: string,
    posterUrl: string,
    description: string
}

interface Review {
    username: string,
    movieTitle: string,
    reviewText: string
}

const Dashboard = () => {

    const [movies, setMovies] = useState<Movie[]>([]);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [showModal, setShowModal] = useState<boolean>(false);
    const [newReview, setNewReview] = useState<Review | null>(null);
    const [query, setQuery] = useState<string>("");

    const navigate = useNavigate();

    useEffect(() => {
        const fetchMovies = () => {
            setMovies(movieList)
        }
        fetchMovies();
    }, []);

    useEffect(() => {
        const fetchMoviesByQuery = () => {
            if (query.trim() === ""){
                setMovies(movieList);
            } else {
                const filteredMovies = movieList.filter(
                    movie => movie.title.toLowerCase().includes(query.toLowerCase())
                )
                setMovies(filteredMovies);
            }
        }
        fetchMoviesByQuery();
    }, [query])

    const writeReview = (username: string, title: string, reviewText: string) => {
        const newReview: Review = {
            movieTitle: title,
            username: username,
            reviewText: reviewText
        };
        setReviews([...reviews, newReview]);
    }

    const handleClickMovie = (title: string) => {
        const titleQuery = title.trim();
        navigate(`/movie/${titleQuery.toLowerCase()}`);
    }

    const handleToggleModal = () => {
        setShowModal(!showModal);
    }

    const handleChangeUsername = (username: string) => {
        if (newReview == null){
            const newReview: Review = {
                username: username,
                movieTitle: "",
                reviewText: ""
            }
            setNewReview(newReview)
        } else {
            setNewReview({
                // movieTitle, reviewTetx, username
                ...newReview, 
                username: username
            })
        }
    }

    const handleChangeMovieTitle = (movieTitle: string) => {
        if (newReview == null){
            const newReview: Review = {
                username: "",
                movieTitle: movieTitle,
                reviewText: ""
            }
            setNewReview(newReview)
        } else {
            setNewReview({
                ...newReview, 
                movieTitle: movieTitle
            })
        }
    }

    const handleChangeReviewText = (reviewText: string) => {
        if (newReview == null){
            const newReview: Review = {
                username: "",
                movieTitle: "",
                reviewText: reviewText
            }
            setNewReview(newReview)
        } else {
            setNewReview({
                ...newReview, 
                reviewText: reviewText
            })
        }
    }

    const handleClickPost = () => {
        if (newReview !== null) {
            if (newReview.username.trim() === "" || newReview.movieTitle.trim() === "" || newReview.reviewText.trim() === ""){
                alert("Please fill the fields correctly");
                return;
            }
            // Fields udah valid
            writeReview(newReview.username, newReview.movieTitle, newReview.reviewText);
            setNewReview(null)
            handleToggleModal();

        } else {
            alert("Please fill the fields correctly");
            return;
        }
    }

    return <div>

        <h2>Movies</h2>

        <input
            type="text"
            placeholder="Search Movies"
            onChange={(e:React.ChangeEvent<HTMLInputElement>) => {
                setQuery(e.target.value);
            }}
            value={query}
        />

        <div className="movie-grid">
            {movies.map((movie, index) => {
                return (
                    <div onClick={() => {handleClickMovie(movie.title)}}>
                        <MovieCard
                            title={movie.title}
                            posterUrl={movie.posterUrl}
                            description={movie.description}
                        />  
                    </div>
                )
            })}
        </div>

        <div className="mb-3"/>
        <h2>Reviews</h2>
        
        <button className="btn btn-secondary" onClick={() => {handleToggleModal()}}>
            Add Review
        </button>

        {reviews.map((review, index) => {
            return <div>
                <h5>{review.movieTitle} - {review.username}</h5>
                <p>{review.reviewText}</p>
            </div>
        })}

        {showModal && <div className="modal d-block" tabIndex={-1}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5">Write Review</h1>
                        <button type="button" className="btn-close" onClick={() => {handleToggleModal()}}></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-3"/>
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-control"
                            value={newReview?.username || ''}
                            onChange={(e) => {handleChangeUsername(e.target.value)}}
                        />

                        <div className="mb-3"/>

                        <label className="form-label">Movie</label>
                        <select 
                            className="form-select"
                            value={newReview?.movieTitle ?? ""}
                            onChange={(e) => {handleChangeMovieTitle(e.target.value)}}
                        >
                            <option value="" disabled>Select Movie</option>
                            {movieList.map((movie, index) => {
                                return (<option value={movie.title}>
                                    {movie.title}
                                </option>)
                            })}
                        </select>

                        <div className="mb-3"/>

                        <label className="form-label">Review Text</label>
                        <input
                            type="text"
                            className="form-control"
                            value={newReview?.reviewText || ''}
                            onChange={(e) => {handleChangeReviewText(e.target.value)}}
                        />
                    </div>
                    <div className="modal-footer">
                        <button 
                            type="button" 
                            className="btn btn-secondary" 
                            onClick={() => {handleToggleModal()}}
                        >
                            Cancel
                        </button>
                        <button 
                            type="button" 
                            className="btn btn-primary"
                            onClick={() => {handleClickPost()}}
                        >
                            Post
                        </button>
                    </div>
                </div>
            </div>
        </div>}
        

    </div>
}

export default Dashboard;