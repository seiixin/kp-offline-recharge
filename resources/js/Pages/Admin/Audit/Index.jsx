import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AuditIndex({ logs = [] }) {
    const rows = logs.length
        ? logs
        : [
              {
                  id: 1,
                  created_at: '—',
                  actor: 'System',
                  type: 'Sample',
                  detail: 'Wireframe audit log entry',
              },
          ];

    return (
        <AdminLayout title="Audit logs">
            <Head title="Audit logs" />

            <div className="space-y-4 text-xs">
                <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-sm font-semibold text-gray-800">Audit logs</h1>
                        <p className="text-[11px] text-gray-500">
                            Read-only view of events from the offline coin system.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs">
                        <input
                            type="text"
                            placeholder="Search by player, agent, or ref"
                            className="border border-dashed rounded px-2 py-1 text-xs w-52"
                        />
                        <select className="border border-dashed rounded px-2 py-1 text-xs">
                            <option>Type (all)</option>
                            <option>Recharge</option>
                            <option>Withdrawal</option>
                            <option>Adjustment</option>
                        </select>
                    </div>
                </header>

                <div className="border border-dashed rounded-lg bg-white overflow-auto">
                    <table className="min-w-full text-xs">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Date</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Actor</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Type</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Detail</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t">
                                    <td className="px-3 py-2 text-gray-700">{row.created_at}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.actor}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.type}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.detail}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
