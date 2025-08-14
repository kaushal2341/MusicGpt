'use client';

import { JSX } from "react";

interface ToggleButtonProps {
    active: boolean;
    onClick: () => void;
    label: string;
    icon: JSX.Element;
}

export default function ToggleButton({ active, onClick, label, icon }: ToggleButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`relative text-sm text-white flex gap-2 items-center justify-center border border-neutral-500 hover:border-neutral-400 transition-all duration-200 rounded-[18px] h-[36px] px-3 z-[1] active:scale-95 hover:shadow-lg hover:ring-2 hover:ring-neutral-400 ${
                active ? 'bg-neutral-500 border-neutral-400 scale-105' : ''
            }`}
        >
            {icon}
            <span className="hidden sm:block">{label}</span>
        </button>
    );
}
