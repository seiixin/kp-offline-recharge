import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import Swal from 'sweetalert2';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import OfflineAgentModal from '@/Components/OfflineAgentModal';

export default function AdminTopups() {
    const rows = [
        { id: 1, agentCode: 'AGENT-001', amount: '₱0.00', status: 'Draft', ref: 'TOPUP-0001' },
    ];
const [showTopupModal, setShowTopupModal] = useState(false);


    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                        Agent top-ups
                    </h2>
                    <p className="text-[11px] text-slate-400">
                        Credits loaded to agent wallets from the main pool.
                    </p>
                </div>
            }
        >
            <Head title="Admin · Top-ups" />

            <div className="space-y-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex gap-2 text-xs">
                        <input
                            type="text"
                            className="w-44 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-100 placeholder:text-slate-500"
                            placeholder="Search agent or ref"
                        />
                        <select className="w-36 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-100">
                            <option>Status · All</option>
                            <option>Pending</option>
                            <option>Completed</option>
                            <option>Cancelled</option>
                        </select>
                    </div>

                    <button type="button" onClick={() => setShowTopupModal(true)} className="mt-1 inline-flex items-center justify-center rounded-full bg-sky-500 px-3 py-1.5 text-[11px] font-semibold text-slate-950 shadow hover:bg-sky-400">
                        New top-up
                    </button>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/80">
                    <table className="min-w-full text-left text-[11px] text-slate-200">
                        <thead className="border-b border-slate-800/80 bg-slate-900/80 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                            <tr>
                                <th className="px-3 py-2">Agent</th>
                                <th className="px-3 py-2">Reference</th>
                                <th className="px-3 py-2">Amount</th>
                                <th className="px-3 py-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t border-slate-800/60">
                                    <td className="px-3 py-2">{row.agentCode}</td>
                                    <td className="px-3 py-2">{row.ref}</td>
                                    <td className="px-3 py-2">{row.amount}</td>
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
    open={showTopupModal}
    onClose={() => setShowTopupModal(false)}
    title="New agent top-up"
    submitLabel="Create top-up"
    onSubmit={() => {
        setShowTopupModal(false);
        Swal.fire({
            title: 'Top-up created',
            text: ': top-up would be posted to the agent wallet.',
            icon: 'success',
            confirmButtonText: 'OK',
        });
    }}
>
    <div className="space-y-3">
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Agent code</label>
            <input
                type="text"
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="AGENT-001"
            />
        </div>
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Amount</label>
                <input
                    type="number"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="e.g. 5000"
                />
            </div>
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Reference</label>
                <input
                    type="text"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="TOPUP-0001 / transaction ID"
                />
            </div>
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Funding source</label>
            <input
                type="text"
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="Main wallet / settlement account"
            />
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Notes</label>
            <textarea
                rows={2}
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="Optional details visible in audit log"
            />
        </div>
    </div>
</OfflineAgentModal>

        </AuthenticatedLayout>
    );
}
