'use client';

interface SubmitButtonProps {
    disabled: boolean;
     onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
}

export default function SubmitButton({ disabled, onClick }: SubmitButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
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
                    disabled ? 'opacity-40' : 'animate-bounce hover:scale-110 hover:rotate-6'
                }`}
            >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22,2 15,22 11,13 2,9 22,2" />
            </svg>
        </button>
    );
}
