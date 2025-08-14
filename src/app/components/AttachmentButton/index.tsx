'use client';

export default function AttachmentButton() {
    return (
        <label className="hover:bg-neutral-500 border border-neutral-500 hover:border-neutral-400 relative cursor-pointer rounded-[18px] w-[36px] h-[36px] active:scale-95 transition-all duration-200 flex justify-center items-center hover:shadow-md hover:ring-2 hover:ring-neutral-400">
            <input accept="audio/*" type="file" className="sr-only" />
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66L9.64 16.2a2 2 0 0 1-2.83-2.83l8.49-8.49"/>
            </svg>
        </label>
    );
}
