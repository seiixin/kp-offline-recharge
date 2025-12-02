import React from 'react';
import { Head } from '@inertiajs/react';
import AgentLayout from '@/Layouts/AgentLayout';

export default function WalletIndex({ wallet = {}, history = [] }) {
    const balance = wallet.balance ?? '₱0.00';
    const reserved = wallet.reserved ?? '₱0.00';

    const rows = history.length
        ? history
        : [
              { id: 1, created_at: '—', type: 'Sample', amount: '₱0.00', note: 'Wireframe only' },
          ];

    return (
        <AgentLayout title="Wallet">
            <Head title="Wallet" />

            <div className="space-y-4 text-xs">
                <header>
                    <h1 className="text-sm font-semibold text-gray-800">Wallet</h1>
                    <p className="text-[11px] text-gray-500">
                        Basic wireframe for the agent wallet and transaction history.
                    </p>
                </header>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="border border-dashed rounded-lg bg-gray-50 px-3 py-3">
                        <div className="text-[11px] text-gray-500 uppercase tracking-wide">
                            Available balance
                        </div>
                        <div className="mt-1 text-lg font-semibold text-gray-800">
                            {balance}
                        </div>
                    </div>
                    <div className="border border-dashed rounded-lg bg-gray-50 px-3 py-3">
                        <div className="text-[11px] text-gray-500 uppercase tracking-wide">
                            Reserved for payouts
                        </div>
                        <div className="mt-1 text-lg font-semibold text-gray-800">
                            {reserved}
                        </div>
                    </div>
                    <div className="border border-dashed rounded-lg bg-gray-50 px-3 py-3">
                        <div className="text-[11px] text-gray-500 uppercase tracking-wide">
                            Actions
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                            <button className="border border-dashed rounded px-3 py-1 text-xs bg-white hover:bg-gray-50">
                                Add funds
                            </button>
                            <button className="border border-dashed rounded px-3 py-1 text-xs bg-white hover:bg-gray-50">
                                Request payout
                            </button>
                        </div>
                    </div>
                </div>

                <section>
                    <h2 className="text-xs font-semibold text-gray-700 mb-2">Wallet history</h2>
                    <div className="border border-dashed rounded-lg bg-white overflow-auto">
                        <table className="min-w-full text-xs">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-3 py-2 text-left font-medium text-gray-500">Date</th>
                                    <th className="px-3 py-2 text-left font-medium text-gray-500">Type</th>
                                    <th className="px-3 py-2 text-left font-medium text-gray-500">Amount</th>
                                    <th className="px-3 py-2 text-left font-medium text-gray-500">Note</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr key={row.id} className="border-t">
                                        <td className="px-3 py-2 text-gray-700">{row.created_at}</td>
                                        <td className="px-3 py-2 text-gray-700">{row.type}</td>
                                        <td className="px-3 py-2 text-gray-700">{row.amount}</td>
                                        <td className="px-3 py-2 text-gray-700">{row.note}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </AgentLayout>
    );
}
