import React from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Dashboard({ stats = {} }) {
    const cards = [
        { label: 'Coins recharged today', value: stats.todayCoins ?? 0 },
        { label: 'Payouts processed', value: stats.todayPayouts ?? 0 },
        { label: 'Active offline agents', value: stats.agentsOnline ?? 0 },
        { label: 'Flagged transactions', value: stats.flags ?? 0 },
    ];

    const quickLinks = [
        { label: 'Agent dashboard', href: '/agent/dashboard', hint: 'View your offline agent workspace' },
        { label: 'Recharges', href: '/agent/recharges', hint: 'Track manual coin top-ups' },
        { label: 'Withdrawals', href: '/agent/withdrawals', hint: 'Handle player withdrawals' },
        { label: 'Admin overview', href: '/admin/overview', hint: 'Monitor agents and balances' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                            Welcome back, KittyParty operator
                        </h2>
                        <p className="text-[11px] text-slate-400">
                            This dashboard is frontend-only for now. Hook it to your APIs when ready.
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="space-y-6">
                <section>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {cards.map((card) => (
                            <div
                                key={card.label}
                                className="rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/90 via-slate-950 to-slate-950/95 px-4 py-3 shadow-[0_18px_45px_rgba(15,23,42,0.9)]"
                            >
                                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                                    {card.label}
                                </p>
                                <p className="mt-2 text-2xl font-semibold text-amber-200">
                                    {card.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="grid gap-4 lg:grid-cols-3">
                    <div className="lg:col-span-2 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4">
                        <h3 className="text-xs font-semibold text-slate-100">
                            Navigation
                        </h3>
                        <p className="mb-3 mt-1 text-[11px] text-slate-400">
                            Click through the wireframe sections below. All data is static for now.
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {quickLinks.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="group flex flex-col rounded-xl border border-slate-800/80 bg-slate-900/60 px-3 py-3 text-xs transition hover:border-amber-400/60 hover:bg-slate-900/90"
                                >
                                    <span className="flex items-center justify-between">
                                        <span className="font-medium text-slate-100 group-hover:text-amber-200">
                                            {item.label}
                                        </span>
                                        <span className="text-[10px] text-slate-500 group-hover:text-amber-300/80">
                                            ↗
                                        </span>
                                    </span>
                                    <span className="mt-1 text-[11px] text-slate-400">
                                        {item.hint}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 p-4 text-[11px] text-slate-300">
                        <h3 className="text-xs font-semibold text-slate-100">
                            What works right now?
                        </h3>
                        <ul className="mt-2 list-disc space-y-1 pl-4">
                            <li>Login / logout via Laravel Breeze.</li>
                            <li>Click-through navigation across Dashboard, Agent, and Admin pages.</li>
                            <li>All pages are frontend-only placeholders (no real DB calls).</li>
                        </ul>
                        <p className="mt-3 text-slate-400">
                            When you are ready, simply replace the static props with API data
                            from your Laravel controllers.
                        </p>
                    </div>
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
