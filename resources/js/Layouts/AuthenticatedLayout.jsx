import React from 'react';
import { usePage } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

function isActive(pathname, href) {
    if (!pathname) return false;
    if (href === '/dashboard') {
        return pathname === '/' || pathname === '/dashboard';
    }
    return pathname.startsWith(href);
}

export default function AuthenticatedLayout({ header, children }) {
    const { auth, csrf_token, url } = usePage().props || {};
    const pathname =
        typeof window !== 'undefined' ? window.location.pathname : url || '';

    const mainNav = [
        { label: 'Dashboard', href: '/dashboard', icon: '⌂' },
    ];

    const agentNav = [
        { label: 'Agent dashboard', href: '/agent/dashboard', icon: 'A' },
        { label: 'Recharges', href: '/agent/recharges', icon: '₵' },
        { label: 'Withdrawals', href: '/agent/withdrawals', icon: '⇣' },
        { label: 'Wallet', href: '/agent/wallet', icon: '◎' },
        { label: 'Commissions', href: '/agent/commissions', icon: '%' },
    ];

    const adminNav = [
        { label: 'Overview', href: '/admin/overview', icon: 'Ω' },
        { label: 'Agents', href: '/admin/agents', icon: '👥' },
        { label: 'Top-ups', href: '/admin/topups', icon: '↑' },
        { label: 'Audit log', href: '/admin/audit', icon: '☰' },
    ];

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-100">
            {/* SIDEBAR */}
            <aside className="hidden w-64 flex-col border-r border-slate-800/80 bg-slate-950/95 px-3 py-4 md:flex">
                <a href="/dashboard" className="mb-6 flex items-center gap-2 px-1">
                    <ApplicationLogo className="scale-90" />
                </a>

                <nav className="flex-1 space-y-5 text-xs">
                    <div>
                        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                            Main
                        </p>
                        <div className="mt-2 space-y-1">
                            {mainNav.map((item) => {
                                const active = isActive(pathname, item.href);
                                return (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[11px] transition ${
                                            active
                                                ? 'bg-slate-900 text-slate-50 shadow-inner shadow-slate-900/60'
                                                : 'text-slate-300 hover:bg-slate-900/70 hover:text-slate-50'
                                        }`}
                                    >
                                        <span
                                            className={`flex h-7 w-7 items-center justify-center rounded-xl border text-[11px] ${
                                                active
                                                    ? 'border-emerald-400/80 bg-emerald-500/10 text-emerald-200'
                                                    : 'border-slate-700/80 bg-slate-900/70 text-slate-400'
                                            }`}
                                        >
                                            {item.icon}
                                        </span>
                                        <span className="truncate">{item.label}</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                            Agent
                        </p>
                        <div className="mt-2 space-y-1">
                            {agentNav.map((item) => {
                                const active = isActive(pathname, item.href);
                                return (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[11px] transition ${
                                            active
                                                ? 'bg-slate-900 text-slate-50 shadow-inner shadow-slate-900/60'
                                                : 'text-slate-300 hover:bg-slate-900/70 hover:text-slate-50'
                                        }`}
                                    >
                                        <span
                                            className={`flex h-7 w-7 items-center justify-center rounded-xl border text-[11px] ${
                                                active
                                                    ? 'border-emerald-400/80 bg-emerald-500/10 text-emerald-200'
                                                    : 'border-slate-700/80 bg-slate-900/70 text-slate-400'
                                            }`}
                                        >
                                            {item.icon}
                                        </span>
                                        <span className="truncate">{item.label}</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                            Admin
                        </p>
                        <div className="mt-2 space-y-1">
                            {adminNav.map((item) => {
                                const active = isActive(pathname, item.href);
                                return (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[11px] transition ${
                                            active
                                                ? 'bg-slate-900 text-slate-50 shadow-inner shadow-slate-900/60'
                                                : 'text-slate-300 hover:bg-slate-900/70 hover:text-slate-50'
                                        }`}
                                    >
                                        <span
                                            className={`flex h-7 w-7 items-center justify-center rounded-xl border text-[11px] ${
                                                active
                                                    ? 'border-emerald-400/80 bg-emerald-500/10 text-emerald-200'
                                                    : 'border-slate-700/80 bg-slate-900/70 text-slate-400'
                                            }`}
                                        >
                                            {item.icon}
                                        </span>
                                        <span className="truncate">{item.label}</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </nav>

                {/* Bottom section: user + logout */}
                <div className="mt-4 border-t border-slate-800/80 pt-3">
                    <div className="flex items-center justify-between px-2">
                        <div className="mr-2 flex flex-1 flex-col truncate text-[11px]">
                            <span className="truncate font-semibold text-slate-100">
                                {auth?.user?.name ?? 'Agent'}
                            </span>
                            <span className="truncate text-[10px] text-emerald-400/80">
                                {auth?.user?.email}
                            </span>
                        </div>
                        <form method="POST" action="/logout">
                            <input type="hidden" name="_token" value={csrf_token} />
                            <button
                                type="submit"
                                className="rounded-full border border-slate-700/70 px-3 py-1.5 text-[10px] font-medium text-slate-200 transition hover:border-pink-500/80 hover:bg-pink-500/10"
                            >
                                Logout
                            </button>
                        </form>
                    </div>
                </div>
            </aside>

            {/* MOBILE TOP BAR (simple) */}
            <div className="flex flex-1 flex-col md:hidden">
                <header className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/95 px-3 py-2">
                    <a href="/dashboard" className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-xl bg-slate-900/80" />
                        <span className="text-xs font-semibold">KittyParty Console</span>
                    </a>
                    <form method="POST" action="/logout">
                        <input type="hidden" name="_token" value={csrf_token} />
                        <button
                            type="submit"
                            className="rounded-full border border-slate-700/70 px-3 py-1 text-[10px] font-medium text-slate-200"
                        >
                            Logout
                        </button>
                    </form>
                </header>

                <main className="flex-1 px-3 py-4">
                    {header && (
                        <div className="mb-3 rounded-xl border border-slate-800/80 bg-slate-950/90 px-3 py-2">
                            {header}
                        </div>
                    )}
                    {children}
                </main>
            </div>

            {/* DESKTOP MAIN AREA */}
            <main className="hidden flex-1 flex-col md:flex">
                {header && (
                    <header className="border-b border-slate-800/80 bg-slate-950/95 px-6 py-4">
                        {header}
                    </header>
                )}
                <div className="flex-1 px-6 py-6">{children}</div>
            </main>
        </div>
    );
}
