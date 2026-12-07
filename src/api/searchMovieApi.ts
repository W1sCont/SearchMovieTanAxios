import axios from 'axios';
import type { OmdbMovies } from "../types"

const KEY_OMDb = "f791e1be";
const url = "https://www.omdbapi.com/";

export const searchMovie = async (search: string): Promise<OmdbMovies> => {
    const res = await axios.get<OmdbMovies>(url, { params: { "apikey": KEY_OMDb, "s": search } });
    return res.data;
}