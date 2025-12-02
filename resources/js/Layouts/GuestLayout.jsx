import React from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-16 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />
                <div className="absolute top-60 -left-16 h-72 w-72 rounded-full bg-pink-500/15 blur-3xl" />
            </div>

            <div className="relative flex min-h-screen items-center justify-center px-4 py-8">
                <div className="w-full max-w-md">
                    <div className="flex flex-col items-center gap-4">
                        <a href="/">
                            <ApplicationLogo />
                        </a>

                        <p className="text-center text-xs text-slate-400">
                            Sign in to manage offline coin recharges, withdrawals, and agents
                            inside the KittyParty backoffice.
                        </p>
                    </div>

                    <div className="mt-6 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.95)] backdrop-blur">
                        {children}
                    </div>

                    <p className="mt-4 text-center text-[11px] text-slate-500">
                        GGH Software · Internal tool · {new Date().getFullYear()}
                    </p>
                </div>
            </div>
        </div>
    );
}
