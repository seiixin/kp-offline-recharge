import React from 'react';
import { Head } from '@inertiajs/react';
import AgentLayout from '@/Layouts/AgentLayout';

export default function WithdrawalsIndex({ withdrawals = [] }) {
    const rows = withdrawals.length
        ? withdrawals
        : [
              {
                  id: 1,
                  created_at: '—',
                  player_id: 'Sample',
                  request_id: 'WD-0001',
                  amount: '₱0.00',
                  status: 'Draft',
              },
          ];

    return (
        <AgentLayout title="Withdrawals">
            <Head title="Withdrawals" />

            <div className="space-y-4 text-xs">
                <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-sm font-semibold text-gray-800">Withdrawals</h1>
                        <p className="text-[11px] text-gray-500">
                            Wireframe list of withdrawal requests handled by the agent.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs">
                        <input
                            type="text"
                            placeholder="Search player or request ID"
                            className="border border-dashed rounded px-2 py-1 text-xs w-48"
                        />
                        <select className="border border-dashed rounded px-2 py-1 text-xs">
                            <option>Status (all)</option>
                            <option>Pending</option>
                            <option>Completed</option>
                            <option>Rejected</option>
                        </select>
                    </div>
                </header>

                <div className="border border-dashed rounded-lg bg-white overflow-auto">
                    <table className="min-w-full text-xs">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Date</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Player ID</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Request ID</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Amount</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t">
                                    <td className="px-3 py-2 text-gray-700">{row.created_at}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.player_id}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.request_id}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.amount}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AgentLayout>
    );
}
