import React from 'react';

export default function ApplicationLogo({ className = '' }) {
    return (
        <div
            className={`inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-amber-400 p-[2px] shadow-sm ${className}`}
        >
            <div className="flex items-center justify-center rounded-2xl bg-slate-950/95 px-2.5 py-2">
                <svg
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                    className="h-8 w-8 text-amber-300"
                >
                    {/* Cat head */}
                    <path
                        d="M16 22L22 8l8 6 8-6 6 14v16c0 8.8-7.2 16-16 16s-16-7.2-16-16V22z"
                        fill="currentColor"
                        opacity="0.9"
                    />
                    {/* Inner face */}
                    <path
                        d="M20 28c0 7 4.5 14 12 14s12-7 12-14v-4c0-1.1-.9-2-2-2H22c-1.1 0-2 .9-2 2v4z"
                        fill="#020617"
                        opacity="0.9"
                    />
                    {/* Eyes */}
                    <circle cx="26" cy="30" r="2" fill="#f9fafb" />
                    <circle cx="38" cy="30" r="2" fill="#f9fafb" />
                    {/* Nose */}
                    <circle cx="32" cy="34" r="1.4" fill="#fbbf24" />
                    {/* Whiskers */}
                    <path
                        d="M18 34h8M18 37h7M46 34h-8M46 37h-7"
                        stroke="#e5e7eb"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                    />
                </svg>
                <div className="ml-2 flex flex-col">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200/80">
                        KittyParty
                    </span>
                    <span className="text-[11px] font-medium text-slate-100/80">
                        Offline Agent Console
                    </span>
                </div>
            </div>
        </div>
    );
}
