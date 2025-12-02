import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AgentDashboard() {
    const cards = [
        { label: 'Available wallet balance', value: '₱0.00' },
        { label: 'Reserved for payouts', value: '₱0.00' },
        { label: 'Recharges today', value: '0' },
        { label: 'Withdrawals today', value: '0' },
    ];

    const sections = [
        { label: 'Recharges', href: '/agent/recharges', desc: 'Manual offline coin top-ups for players.' },
        { label: 'Withdrawals', href: '/agent/withdrawals', desc: 'Process and monitor player withdrawal tickets.' },
        { label: 'Wallet', href: '/agent/wallet', desc: 'View your internal wallet and credit movement.' },
        { label: 'Commissions', href: '/agent/commissions', desc: 'Track your earnings from completed recharges.' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                        Agent workspace
                    </h2>
                    <p className="text-[11px] text-slate-400">
                        High-level view of your offline coin operations. Static UI only for now.
                    </p>
                </div>
            }
        >
            <Head title="Agent dashboard" />

            <div className="space-y-6">
                <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {cards.map((card) => (
                        <div
                            key={card.label}
                            className="rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-3"
                        >
                            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                                {card.label}
                            </p>
                            <p className="mt-2 text-xl font-semibold text-emerald-300">
                                {card.value}
                            </p>
                        </div>
                    ))}
                </section>

                <section>
                    <h3 className="mb-2 text-xs font-semibold text-slate-100">
                        Sections
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {sections.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="group flex flex-col rounded-xl border border-slate-800/80 bg-slate-900/60 px-3 py-3 text-xs transition hover:border-emerald-400/60 hover:bg-slate-900/90"
                            >
                                <span className="flex items-center justify-between">
                                    <span className="font-medium text-slate-100 group-hover:text-emerald-200">
                                        {item.label}
                                    </span>
                                    <span className="text-[10px] text-slate-500 group-hover:text-emerald-300/80">
                                        ↗
                                    </span>
                                </span>
                                <span className="mt-1 text-[11px] text-slate-400">
                                    {item.desc}
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
