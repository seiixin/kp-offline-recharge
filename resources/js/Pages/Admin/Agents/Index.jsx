import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AgentsIndex({ agents = [] }) {
    const rows = agents.length
        ? agents
        : [
              {
                  id: 1,
                  code: 'AGENT-001',
                  name: 'Sample Agent',
                  phone: '+63 900 000 0000',
                  status: 'Active',
              },
          ];

    return (
        <AdminLayout title="Agents">
            <Head title="Agents" />

            <div className="space-y-4 text-xs">
                <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-sm font-semibold text-gray-800">Agents</h1>
                        <p className="text-[11px] text-gray-500">
                            Wireframe directory of offline recharge agents.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs">
                        <input
                            type="text"
                            placeholder="Search agent"
                            className="border border-dashed rounded px-2 py-1 text-xs w-48"
                        />
                        <button className="border border-dashed rounded px-3 py-1 text-xs bg-white hover:bg-gray-50">
                            Add agent
                        </button>
                    </div>
                </header>

                <div className="border border-dashed rounded-lg bg-white overflow-auto">
                    <table className="min-w-full text-xs">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Code</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Name</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Phone</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Status</th>
                                <th className="px-3 py-2 text-left font-medium text-gray-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t">
                                    <td className="px-3 py-2 text-gray-700">{row.code}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.name}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.phone}</td>
                                    <td className="px-3 py-2 text-gray-700">{row.status}</td>
                                    <td className="px-3 py-2 text-gray-700">
                                        <Link
                                            href={`/admin/agents/${row.id}`}
                                            className="underline hover:no-underline"
                                        >
                                            Edit
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
