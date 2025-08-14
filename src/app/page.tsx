'use client';

import { useState, useEffect, ChangeEvent, MouseEvent } from 'react';

export default function SongCreationInterface() {
    const [songDescription, setSongDescription] = useState<string>('');
    const [isInstrumental, setIsInstrumental] = useState<boolean>(false);
    const [showLyrics, setShowLyrics] = useState<boolean>(false);
    const [toolsOpen, setToolsOpen] = useState<boolean>(false);

    // Looping text for title
    const titlePhrases = [
        "What song should we create?",
        "Let’s make something magical 🎵",
        "Your next hit starts here!"
    ];
    const [titleText, setTitleText] = useState<string>('');
    const [titleIndex, setTitleIndex] = useState<number>(0);
    const [titleDeleting, setTitleDeleting] = useState<boolean>(false);

    // Looping text for placeholder
    const placeholderPhrases = [
        "Describe your song...",
        "What vibe are we going for?",
        "Tell me about your melody 🎶"
    ];
    const [placeholderText, setPlaceholderText] = useState<string>('');
    const [placeholderIndex, setPlaceholderIndex] = useState<number>(0);
    const [placeholderDeleting, setPlaceholderDeleting] = useState<boolean>(false);

    // Typing animation for title
    useEffect(() => {
        const currentPhrase = titlePhrases[titleIndex];
        const speed = titleDeleting ? 50 : 80;

        const timer = setTimeout(() => {
            if (!titleDeleting && titleText.length < currentPhrase.length) {
                setTitleText(currentPhrase.slice(0, titleText.length + 1));
            } else if (titleDeleting && titleText.length > 0) {
                setTitleText(currentPhrase.slice(0, titleText.length - 1));
            } else if (!titleDeleting && titleText.length === currentPhrase.length) {
                setTimeout(() => setTitleDeleting(true), 1200);
            } else if (titleDeleting && titleText.length === 0) {
                setTitleDeleting(false);
                setTitleIndex((prev) => (prev + 1) % titlePhrases.length);
            }
        }, speed);

        return () => clearTimeout(timer);
    }, [titleText, titleDeleting, titleIndex]);

    // Typing animation for placeholder
    useEffect(() => {
        const currentPhrase = placeholderPhrases[placeholderIndex];
        const speed = placeholderDeleting ? 40 : 70;

        const timer = setTimeout(() => {
            if (!placeholderDeleting && placeholderText.length < currentPhrase.length) {
                setPlaceholderText(currentPhrase.slice(0, placeholderText.length + 1));
            } else if (placeholderDeleting && placeholderText.length > 0) {
                setPlaceholderText(currentPhrase.slice(0, placeholderText.length - 1));
            } else if (!placeholderDeleting && placeholderText.length === currentPhrase.length) {
                setTimeout(() => setPlaceholderDeleting(true), 1000);
            } else if (placeholderDeleting && placeholderText.length === 0) {
                setPlaceholderDeleting(false);
                setPlaceholderIndex((prev) => (prev + 1) % placeholderPhrases.length);
            }
        }, speed);

        return () => clearTimeout(timer);
    }, [placeholderText, placeholderDeleting, placeholderIndex]);

    const handleSubmit = (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (songDescription.trim()) {
            console.log('Creating song:', {
                description: songDescription,
                instrumental: isInstrumental,
                lyrics: showLyrics
            });
        }
    };

    const handleDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setSongDescription(e.target.value);
    };

    return (
        <div className="bg-gray-950 min-h-screen flex items-center justify-center p-6">
            <div className="w-full max-w-4xl">
                {/* Animated Title */}
                <h1 className="text-white text-4xl md:text-5xl font-medium text-center mb-12">
                    {titleText}
                    <span className="animate-pulse">|</span>
                </h1>

                <div className="group relative w-full h-full transition duration-200 bg-gray-800/60 rounded-[27px] z-10 shadow-lg backdrop-blur-md">
                    <div className="overflow-hidden pb-[50px]">
                        <textarea
                            spellCheck
                            placeholder={placeholderText}
                            value={songDescription}
                            onChange={handleDescriptionChange}
                            className="py-5 px-5 block outline-none resize-none w-full text-white bg-transparent text-base min-h-[66px] placeholder-neutral-400"
                        />

                        <div className="flex justify-between items-center absolute left-[12px] right-[12px] bottom-[12px] h-[36px]">
                            <div className="flex gap-2">
                                {/* Attachment */}
                                <label className="hover:bg-neutral-500 border border-neutral-500 hover:border-neutral-400 relative cursor-pointer rounded-[18px] w-[36px] h-[36px] active:scale-95 transition-all duration-200 flex justify-center items-center hover:shadow-md hover:ring-2 hover:ring-neutral-400">
                                    <input accept="audio/*" type="file" className="sr-only" />
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                                        <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66L9.64 16.2a2 2 0 0 1-2.83-2.83l8.49-8.49"/>
                                    </svg>
                                </label>

                                {/* Instrumental */}
                                <button
                                    type="button"
                                    onClick={() => setIsInstrumental(!isInstrumental)}
                                    className={`relative text-sm text-white flex gap-2 items-center justify-center border border-neutral-500 hover:border-neutral-400 transition-all duration-200 rounded-[18px] h-[36px] px-3 z-[1] active:scale-95 hover:shadow-lg hover:ring-2 hover:ring-neutral-400 ${
                                        isInstrumental ? 'bg-neutral-500 border-neutral-400 scale-105' : ''
                                    }`}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                                        <rect x="7" y="7" width="3" height="9"/>
                                        <rect x="14" y="7" width="3" height="5"/>
                                    </svg>
                                    <span className="hidden sm:block">Instrumental</span>
                                </button>

                                {/* Lyrics */}
                                <button
                                    type="button"
                                    onClick={() => setShowLyrics(!showLyrics)}
                                    className={`relative text-sm text-white flex gap-2 items-center justify-center border border-neutral-500 hover:border-neutral-400 transition-all duration-200 rounded-[18px] h-[36px] px-3 z-[1] active:scale-95 hover:shadow-lg hover:ring-2 hover:ring-neutral-400 ${
                                        showLyrics ? 'bg-neutral-500 border-neutral-400 scale-105' : ''
                                    }`}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className={showLyrics ? '' : 'opacity-60'}>
                                        <line x1="12" y1="5" x2="12" y2="19"/>
                                        <line x1="5" y1="12" x2="19" y2="12"/>
                                    </svg>
                                    <span className="hidden sm:block">Lyrics</span>
                                </button>
                            </div>

                            {/* Submit */}
                            <div className="w-[36px] h-[36px]">
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={!songDescription.trim()}
                                    className="w-full h-full relative flex justify-center items-center rounded-full overflow-hidden bg-neutral-600 transition-all duration-200 disabled:opacity-50 hover:bg-gray-300/20 hover:shadow-lg hover:ring-2 hover:ring-neutral-400 active:scale-95"
                                >
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="white"
                                        strokeWidth="1.5"
                                        className={`transition-transform duration-300 transform ${
                                            !songDescription.trim()
                                                ? 'opacity-40'
                                                : 'animate-bounce hover:scale-110 hover:rotate-6'
                                        }`}
                                    >
                                        <line x1="22" y1="2" x2="11" y2="13"/>
                                        <polygon points="22,2 15,22 11,13 2,9 22,2"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Tools Menu */}
                    <div className="absolute right-[60px] bottom-[12px]">
                        <button
                            type="button"
                            onClick={() => setToolsOpen(!toolsOpen)}
                            className="transition-all duration-200 hover:bg-neutral-400 text-sm text-white flex gap-[5px] items-center h-[36px] rounded-[18px] px-[12px] hover:shadow-lg hover:ring-2 hover:ring-neutral-400 active:scale-95"
                        >
                            <span>Tools</span>
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="white"
                                strokeWidth="1.5"
                                className={`transition-transform duration-200 transform ${toolsOpen ? 'rotate-180' : 'rotate-0'}`}
                            >
                                <polyline points="6,9 12,15 18,9"/>
                            </svg>
                        </button>

                        {toolsOpen && (
                            <div className="absolute right-0 mt-2 w-44 bg-gray-800 rounded-lg shadow-lg border border-neutral-700 z-50 overflow-hidden">
                                <button className="w-full text-left px-4 py-2 text-white hover:bg-gray-700 transition-colors duration-150">
                                    Create Anything
                                </button>
                                <button className="w-full text-left px-4 py-2 text-white hover:bg-gray-700 transition-colors duration-150">
                                    Text to Speech
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
