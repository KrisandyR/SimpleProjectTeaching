
interface MovieCardProps {
    title: string;
    posterUrl: string;
    description: string;
    //showFullscreen?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({
    title,
    posterUrl,
    description,
    //showFullscreen
}) => {

    //console.log(showFullscreen)

    return <div className="card" style={{width: '28rem'}}>
        <img className="card-img-top" src={posterUrl}/>
        <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
        </div>        
    </div>
}

export default MovieCard