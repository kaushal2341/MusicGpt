'use client';
import { useState, ChangeEvent, MouseEvent } from 'react';
import AnimatedText from '@/app/components/AnimatedText';
import ToggleButton from '@/app/components/ToggleButton';
import SubmitButton from '@/app/components/SubmitButton';
import ToolsMenu from '@/app/components/ToolsMenu';
import AttachmentButton from '@/app/components/AttachmentButton';

export default function Home() {
    const [songDescription, setSongDescription] = useState('');
    const [isInstrumental, setIsInstrumental] = useState(false);
    const [showLyrics, setShowLyrics] = useState(false);

    const titlePhrases = ["What song should we create?", "Let’s make something magical 🎵", "Your next hit starts here!"];
    const placeholderPhrases = ["Describe your song...", "What vibe are we going for?", "Tell me about your melody 🎶"];

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (songDescription.trim()) {
            console.log({ description: songDescription, instrumental: isInstrumental, lyrics: showLyrics });
        }
    };

    return (
        <div className="bg-gray-950 min-h-screen flex items-center justify-center p-6">
            <div className="w-full max-w-4xl">
                {/* Title */}
                <h1 className="text-white text-4xl md:text-5xl font-medium text-center mb-12">
                    <AnimatedText phrases={titlePhrases} />
                </h1>

                {/* Input area */}
                <div className="group relative w-full h-full transition duration-200 bg-gray-800/60 rounded-[27px] z-10 shadow-lg backdrop-blur-md">
                    <div className="overflow-hidden pb-[50px]">
                        <textarea
                            spellCheck
                            placeholder={placeholderPhrases[0]}
                            value={songDescription}
                            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setSongDescription(e.target.value)}
                            className="py-5 px-5 block outline-none resize-none w-full text-white bg-transparent text-base min-h-[66px] placeholder-neutral-400"
                        />

                        <div className="flex justify-between items-center absolute left-[12px] right-[12px] bottom-[12px] h-[36px]">
                            <div className="flex gap-2">
                                <AttachmentButton />
                                <ToggleButton
                                    active={isInstrumental}
                                    onClick={() => setIsInstrumental(!isInstrumental)}
                                    label="Instrumental"
                                    icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><rect x="7" y="7" width="3" height="9"/><rect x="14" y="7" width="3" height="5"/></svg>}
                                />

                                <ToggleButton
                                    active={showLyrics}
                                    onClick={() => setShowLyrics(!showLyrics)}
                                    label="Lyrics"
                                    icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>}
                                />
                            </div>

                            <div className="flex gap-2 items-center">
                                <ToolsMenu />
                                 <SubmitButton disabled={!songDescription.trim()} onClick={handleSubmit} />
                              
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
