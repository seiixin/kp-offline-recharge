import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import Swal from 'sweetalert2';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import OfflineAgentModal from '@/Components/OfflineAgentModal';

export default function AgentRecharges() {
    const rows = [
        { id: 1, playerId: 'KP-000001', amount: '₱0.00', status: 'Draft', method: 'GCash', ref: '—' },
    ];
const [showRechargeModal, setShowRechargeModal] = useState(false);


    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                        Offline recharges
                    </h2>
                    <p className="text-[11px] text-slate-400">
                        Static table for now. Replace with real data from your recharge logs.
                    </p>
                </div>
            }
        >
            <Head title="Agent · Recharges" />

            <div className="space-y-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex gap-2 text-xs">
                        <input
                            type="text"
                            className="w-44 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-100 placeholder:text-slate-500"
                            placeholder="Search player or ref"
                        />
                        <select className="w-36 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-100">
                            <option>Status · All</option>
                            <option>Pending</option>
                            <option>Completed</option>
                            <option>Rejected</option>
                        </select>
                    </div>

                    <button type="button" onClick={() => setShowRechargeModal(true)} className="mt-1 inline-flex items-center justify-center rounded-full bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-slate-950 shadow hover:bg-emerald-400">
                        New recharge
                    </button>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/80">
                    <table className="min-w-full text-left text-[11px] text-slate-200">
                        <thead className="border-b border-slate-800/80 bg-slate-900/80 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                            <tr>
                                <th className="px-3 py-2">Player ID</th>
                                <th className="px-3 py-2">Amount</th>
                                <th className="px-3 py-2">Method</th>
                                <th className="px-3 py-2">Reference</th>
                                <th className="px-3 py-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t border-slate-800/60">
                                    <td className="px-3 py-2">{row.playerId}</td>
                                    <td className="px-3 py-2">{row.amount}</td>
                                    <td className="px-3 py-2 text-slate-300">{row.method}</td>
                                    <td className="px-3 py-2 text-slate-400">{row.ref}</td>
                                    <td className="px-3 py-2">
                                        <span className="inline-flex rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-200">
                                            {row.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        <OfflineAgentModal
    open={showRechargeModal}
    onClose={() => setShowRechargeModal(false)}
    title="New offline recharge"
    submitLabel="Create recharge"
    onSubmit={() => {
        setShowRechargeModal(false);
        Swal.fire({
            title: 'Recharge created',
            text: 'Offline recharge saved successfully.',
            icon: 'success',
            confirmButtonText: 'OK',
        });
    }}
>
    <div className="space-y-3">
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Player ID</label>
            <input
                type="text"
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="KP-000001"
            />
        </div>
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Country</label>
                <input
                    type="text"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="Philippines"
                />
            </div>
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Payment method</label>
                <input
                    type="text"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="GCash / Maya / Bank"
                />
            </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Coins amount</label>
                <input
                    type="number"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="e.g. 5000"
                />
            </div>
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Reference no.</label>
                <input
                    type="text"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="GCASH-REF-1234"
                />
            </div>
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Notes</label>
            <textarea
                rows={2}
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="Optional remarks for this recharge"
            />
        </div>
    </div>
</OfflineAgentModal>

        </AuthenticatedLayout>
    );
}
