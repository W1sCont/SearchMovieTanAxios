import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";

import "./style.css";

type InputFieldProps = {
    onSubmit: (text: string) => void;
};

export const InputField = ({ onSubmit }: InputFieldProps) => {
    const [text, setText] = useState("");

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(text);
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <input
                className="search-input"
                type="text"
                value={text}
                onChange={onChange}
                placeholder="Наприклад, Matrix або Inception..."
            />
            <button className="search-button" type="submit">
                Search
            </button>
        </form>
    );
};