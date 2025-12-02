import React from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AdminAudit() {
    const rows = [
        { id: 1, actor: 'System', type: 'Sample', detail: 'Wireframe audit log entry', at: '—' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                        Audit log
                    </h2>
                    <p className="text-[11px] text-slate-400">
                        Keep a trace of adjustments, recharges, and withdrawals once backend is ready.
                    </p>
                </div>
            }
        >
            <Head title="Admin · Audit" />

            <div className="space-y-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex gap-2 text-xs">
                        <input
                            type="text"
                            className="w-48 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-100 placeholder:text-slate-500"
                            placeholder="Search by actor or detail"
                        />
                        <select className="w-36 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-100">
                            <option>Type · All</option>
                            <option>Recharge</option>
                            <option>Withdrawal</option>
                            <option>Adjustment</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/80">
                    <table className="min-w-full text-left text-[11px] text-slate-200">
                        <thead className="border-b border-slate-800/80 bg-slate-900/80 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                            <tr>
                                <th className="px-3 py-2">When</th>
                                <th className="px-3 py-2">Actor</th>
                                <th className="px-3 py-2">Type</th>
                                <th className="px-3 py-2">Detail</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t border-slate-800/60">
                                    <td className="px-3 py-2 text-slate-400">{row.at}</td>
                                    <td className="px-3 py-2">{row.actor}</td>
                                    <td className="px-3 py-2 text-slate-300">{row.type}</td>
                                    <td className="px-3 py-2 text-slate-200">{row.detail}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
