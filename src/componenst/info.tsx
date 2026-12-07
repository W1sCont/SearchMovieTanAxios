import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { searchMovie } from "../api/searchMovieApi"
import { ShowMovieInfo } from './showMovie';
import { InputField } from './inputField';

import "./style.css";

export const Search = () => {
    const [title, setTitle] = useState("");
    const { data, isLoading, isError, error, isFetching } = useQuery({
        queryKey: ['movies', title],
        queryFn: (() => (
            searchMovie(title)
        )),
        staleTime: 1000 * 60 * 5,
        enabled: title.trim().length > 0
    });

    return (
        <section className="search-section">
            <div className="search-container">
                <h3 className="search-heading">Введіть назву фільму для пошуку</h3>
                <InputField onSubmit={setTitle} />

                {isFetching && <p className="status-badge">Оновлення...</p>}
                {isLoading && <p className="status-message">Завантаження даних...</p>}
                {isError && (
                    <p className="error-message">Помилка: {(error as Error).message}</p>
                )}

                {data?.Response === "True" && Array.isArray(data.Search) && (
                    <div className="movies-grid">
                        {data.Search.map((elem) => (
                            <ShowMovieInfo key={elem.imdbID} data={elem} />
                        ))}
                    </div>
                )}

                {data?.Response === "False" && (
                    <p className="error-message">Нічого не знайдено: {data.Error}</p>
                )}
            </div>
        </section>
    );

}