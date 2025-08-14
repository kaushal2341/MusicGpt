'use client';
import { useState } from 'react';

interface ToolsMenuProps {
    options?: string[];
}

export default function ToolsMenu({ options = ["Create Anything", "Text to Speech"] }: ToolsMenuProps) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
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
                    className={`transition-transform duration-200 transform ${open ? 'rotate-180' : 'rotate-0'}`}
                >
                    <polyline points="6,9 12,15 18,9" />
                </svg>
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-44 bg-gray-800 rounded-lg shadow-lg border border-neutral-700 z-50 overflow-hidden">
                    {options.map((opt) => (
                        <button key={opt} className="w-full text-left px-4 py-2 text-white hover:bg-gray-700 transition-colors duration-150">
                            {opt}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
