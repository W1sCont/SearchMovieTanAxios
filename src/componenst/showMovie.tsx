import type { OmdbSearchItem } from "../types";

import "./style.css";

type ShowMovieInfoProps = {
    data: OmdbSearchItem;
};

export const ShowMovieInfo = ({ data }: ShowMovieInfoProps) => {
    return (
        <article className="movie-card">
            <div className="movie-poster-wrap">
                <img
                    className="movie-poster"
                    src={data.Poster !== "N/A" ? data.Poster : "https://via.placeholder.com/300x445?text=No+Poster"}
                    alt={data.Title || "Movie poster"}
                    loading="lazy"
                />
            </div>
            <div className="movie-body">
                <div className="movie-header">
                    <h4 className="movie-title">{data.Title}</h4>
                    <span className="movie-year">{data.Year}</span>
                </div>
                <span className="movie-type">{data.Type}</span>
            </div>
        </article>
    );
};