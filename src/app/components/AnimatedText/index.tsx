'use client';
import { useState, useEffect } from 'react';

interface AnimatedTextProps {
    phrases: string[];
    speed?: number;
}

export default function AnimatedText({ phrases, speed = 80 }: AnimatedTextProps) {
    const [text, setText] = useState('');
    const [index, setIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const currentPhrase = phrases[index];
        const timer = setTimeout(() => {
            if (!deleting && text.length < currentPhrase.length) {
                setText(currentPhrase.slice(0, text.length + 1));
            } else if (deleting && text.length > 0) {
                setText(currentPhrase.slice(0, text.length - 1));
            } else if (!deleting && text.length === currentPhrase.length) {
                setTimeout(() => setDeleting(true), 1200);
            } else if (deleting && text.length === 0) {
                setDeleting(false);
                setIndex((prev) => (prev + 1) % phrases.length);
            }
        }, deleting ? 50 : speed);

        return () => clearTimeout(timer);
    }, [text, deleting, index, phrases, speed]);

    return <span>{text}<span className="animate-pulse">|</span></span>;
}