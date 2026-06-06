import React from "react";

export default function Joke(prop) {
    return(
        <div>
            <p>Joke: {prop.setup}</p>
            <p>Punchline: {prop.punch}</p>
        </div>
    )
}