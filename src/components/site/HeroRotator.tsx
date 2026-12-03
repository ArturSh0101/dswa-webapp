"use client";

import React, {useEffect, useState} from "react";

const HeroRotator = ({words}: { words: string[] }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
        return () => window.clearInterval(id);
    }, [words.length]);

    return (
        <span className="rotator" aria-live="polite">
            <span key={index} className="rotator-word">{words[index]}</span>
        </span>
    );
};

export default HeroRotator;
