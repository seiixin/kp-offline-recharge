import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AdminOverview() {
    const tiles = [
        { label: 'Agents', href: '/admin/agents', desc: 'View all offline recharge agents.' },
        { label: 'Top-ups', href: '/admin/topups', desc: 'Track credits loaded to agents.' },
        { label: 'Audit log', href: '/admin/audit', desc: 'See important events and adjustments.' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                        Admin overview
                    </h2>
                    <p className="text-[11px] text-slate-400">
                        Use this as a visual reference for the backoffice once the real APIs are wired in.
                    </p>
                </div>
            }
        >
            <Head title="Admin · Overview" />

            <div className="grid gap-4 sm:grid-cols-3">
                {tiles.map((tile) => (
                    <Link
                        key={tile.href}
                        href={tile.href}
                        className="group rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-3 text-xs transition hover:border-emerald-400/60 hover:bg-slate-900/80"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-semibold text-slate-100 group-hover:text-emerald-200">
                                {tile.label}
                            </span>
                            <span className="text-[10px] text-slate-500 group-hover:text-emerald-300/80">
                                ↗
                            </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-400">{tile.desc}</p>
                    </Link>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
