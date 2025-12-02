import React from 'react';
import { Head } from '@inertiajs/react';
import AgentLayout from '@/Layouts/AgentLayout';

export default function CommissionsIndex({ summary = {}, commissions = [] }) {
    const totals = {
        today: summary.today ?? '₱0.00',
        month: summary.month ?? '₱0.00',
        lifetime: summary.lifetime ?? '₱0.00',
    };

    const rows = commissions.length
        ? commissions
        : [
              { id: 1, created_at: '—', player_id: 'Sample', source: 'Recharge', amount: '₱0.00' },
          ];

    return (
        <AgentLayout title="Commissions">
            <Head title="Commissions" />

            <div className="space-y-4 text-xs">
                <header>
                    <h1 className="text-sm font-semibold text-gray-800">Commissions</h1>
                    <p className="text-[11px] text-gray-500">
                        Wireframe view of your earned commissions from offline recharges.
                    </p>
                </header>

                <div className="grid gap-3 sm:grid-cols-3">
                    <div className="border border-dashed rounded-lg bg-gray-50 px-3 py-3">
                        <div className="text-[11px] text-gray-500 uppercase tracking-wide">
                            Today
                        </div>
                        <div className="mt-1 text-lg font-semibold text-gray-800">
                            {totals.today}
                        </div>
                    </div>
                    <div className="border border-dashed rounded-lg bg-gray-50 px-3 py-3">
                        <div className="text-[11px] text-gray-500 uppercase tracking-wide">
                            This month
                        </div>
                        <div className="mt-1 text-lg font-semibold text-gray-800">
                            {totals.month}
                        </div>
                    </div>
                    <div className="border border-dashed rounded-lg bg-gray-50 px-3 py-3">
                        <div className="text-[11px] text-gray-500 uppercase tracking-wide">
                            Lifetime
                        </div>
                        <div className="mt-1 text-lg font-semibold text-gray-800">
                            {totals.lifetime}
                        </div>
                    </div>
                </div>

                <section>
                    <h2 className="text-xs font-semibold text-gray-700 mb-2">Commission history</h2>
                    <div className="border border-dashed rounded-lg bg-white overflow-auto">
                        <table className="min-w-full text-xs">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-3 py-2 text-left font-medium text-gray-500">Date</th>
                                    <th className="px-3 py-2 text-left font-medium text-gray-500">Player ID</th>
                                    <th className="px-3 py-2 text-left font-medium text-gray-500">Source</th>
                                    <th className="px-3 py-2 text-left font-medium text-gray-500">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr key={row.id} className="border-t">
                                        <td className="px-3 py-2 text-gray-700">{row.created_at}</td>
                                        <td className="px-3 py-2 text-gray-700">{row.player_id}</td>
                                        <td className="px-3 py-2 text-gray-700">{row.source}</td>
                                        <td className="px-3 py-2 text-gray-700">{row.amount}</td>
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
