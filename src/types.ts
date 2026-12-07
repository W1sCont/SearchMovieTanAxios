export type OmdbMovieResponse = {
    Response: string,
    Error?: string,
    Title?: string,
    Year?: string,
    Plot?: string,
    Poster?: string,
    Genre?: string,
    imdbRating?: string,
    Type?: string
}

export type OmdbSearchItem = {
    Title?: string,
    Year?: string,
    imdbID: string,
    Type?: string,
    Poster?: string
}

export type OmdbMovies = {
    Response: string,
    Error: string,
    Search: OmdbSearchItem[],
    totalResults: string
}