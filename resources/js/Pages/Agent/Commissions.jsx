import React from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AgentCommissions() {
    const summary = {
        today: '₱0.00',
        month: '₱0.00',
        lifetime: '₱0.00',
    };

    const rows = [
        { id: 1, playerId: 'KP-000001', source: 'Recharge', amount: '₱0.00' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                        Commissions
                    </h2>
                    <p className="text-[11px] text-slate-400">
                        Preview how your commission ledger could look like.
                    </p>
                </div>
            }
        >
            <Head title="Agent · Commissions" />

            <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-3">
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                            Today
                        </p>
                        <p className="mt-2 text-xl font-semibold text-emerald-300">
                            {summary.today}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-3">
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                            This month
                        </p>
                        <p className="mt-2 text-xl font-semibold text-emerald-300">
                            {summary.month}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-3">
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                            Lifetime
                        </p>
                        <p className="mt-2 text-xl font-semibold text-emerald-300">
                            {summary.lifetime}
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/80">
                    <table className="min-w-full text-left text-[11px] text-slate-200">
                        <thead className="border-b border-slate-800/80 bg-slate-900/80 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                            <tr>
                                <th className="px-3 py-2">Player ID</th>
                                <th className="px-3 py-2">Source</th>
                                <th className="px-3 py-2">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t border-slate-800/60">
                                    <td className="px-3 py-2">{row.playerId}</td>
                                    <td className="px-3 py-2 text-slate-300">{row.source}</td>
                                    <td className="px-3 py-2">{row.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
