import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import Swal from 'sweetalert2';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import OfflineAgentModal from '@/Components/OfflineAgentModal';

export default function AgentWallet() {
    const rows = [
        { id: 1, type: 'Sample', direction: '+', amount: '₱0.00', note: 'Wireframe only' },
    ];
const [showAddFundsModal, setShowAddFundsModal] = useState(false);
const [showPayoutModal, setShowPayoutModal] = useState(false);


    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                        Agent wallet
                    </h2>
                    <p className="text-[11px] text-slate-400">
                        Visual only: wallet balance, reserved funds, and transaction history.
                    </p>
                </div>
            }
        >
            <Head title="Agent · Wallet" />

            <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-3">
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                            Available
                        </p>
                        <p className="mt-2 text-xl font-semibold text-emerald-300">₱0.00</p>
                    </div>
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-3">
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                            Reserved
                        </p>
                        <p className="mt-2 text-xl font-semibold text-amber-300">₱0.00</p>
                    </div>
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/80 px-4 py-3">
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                            Actions
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                            <button type="button" onClick={() => setShowAddFundsModal(true)} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 hover:border-emerald-400/70 hover:text-emerald-200">
                                Add funds
                            </button>
                            <button type="button" onClick={() => setShowPayoutModal(true)} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 hover:border-sky-400/70 hover:text-sky-200">
                                Request payout
                            </button>
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/80">
                    <table className="min-w-full text-left text-[11px] text-slate-200">
                        <thead className="border-b border-slate-800/80 bg-slate-900/80 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                            <tr>
                                <th className="px-3 py-2">Type</th>
                                <th className="px-3 py-2">Direction</th>
                                <th className="px-3 py-2">Amount</th>
                                <th className="px-3 py-2">Note</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t border-slate-800/60">
                                    <td className="px-3 py-2">{row.type}</td>
                                    <td className="px-3 py-2 text-slate-300">{row.direction}</td>
                                    <td className="px-3 py-2">{row.amount}</td>
                                    <td className="px-3 py-2 text-slate-400">{row.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        <OfflineAgentModal
    open={showAddFundsModal}
    onClose={() => setShowAddFundsModal(false)}
    title="Add funds to wallet"
    submitLabel="Add funds"
    onSubmit={() => {
        setShowAddFundsModal(false);
        Swal.fire({
            title: 'Funds added',
            text: ' wallet balance would be updated here.',
            icon: 'success',
            confirmButtonText: 'OK',
        });
    }}
>
    <div className="space-y-3">
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Amount</label>
            <input
                type="number"
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="e.g. 2000"
            />
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Source</label>
            <input
                type="text"
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="Bank transfer / cash / adjustment"
            />
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Notes</label>
            <textarea
                rows={2}
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="Optional admin/agent remarks"
            />
        </div>
    </div>
</OfflineAgentModal>

<OfflineAgentModal
    open={showPayoutModal}
    onClose={() => setShowPayoutModal(false)}
    title="Request payout"
    submitLabel="Submit request"
    onSubmit={() => {
        setShowPayoutModal(false);
        Swal.fire({
            title: 'Payout requested',
            text: ': payout request would be sent to admin approval.',
            icon: 'success',
            confirmButtonText: 'OK',
        });
    }}
>
    <div className="space-y-3">
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Amount to withdraw</label>
            <input
                type="number"
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="e.g. full available balance"
            />
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Payout channel</label>
            <input
                type="text"
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="GCash / Bank / Coins wallet"
            />
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Account / number</label>
            <input
                type="text"
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="@username or account number"
            />
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Notes</label>
            <textarea
                rows={2}
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                placeholder="Optional instructions for admin"
            />
        </div>
    </div>
</OfflineAgentModal>

        </AuthenticatedLayout>
    );
}
