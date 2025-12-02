import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AgentEdit({ agentId, agent = {} }) {
    const data = {
        code: agent.code ?? 'AGENT-001',
        name: agent.name ?? 'Sample Agent',
        phone: agent.phone ?? '+63 900 000 0000',
        status: agent.status ?? 'Active',
        notes: agent.notes ?? '',
    };

    return (
        <AdminLayout title="Edit agent">
            <Head title="Edit agent" />

            <div className="space-y-4 text-xs">
                <header>
                    <h1 className="text-sm font-semibold text-gray-800">
                        Edit agent <span className="text-gray-500">#{agentId}</span>
                    </h1>
                    <p className="text-[11px] text-gray-500">
                        Wireframe-only form. Connect this to your real update endpoint later.
                    </p>
                </header>

                <form
                    onSubmit={(e) => e.preventDefault()}
                    className="border border-dashed rounded-lg bg-white p-4 space-y-3 max-w-xl"
                >
                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="space-y-1">
                            <label className="text-[11px] text-gray-600">Agent code</label>
                            <input
                                type="text"
                                defaultValue={data.code}
                                className="border border-dashed rounded px-2 py-1 text-xs w-full"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] text-gray-600">Name</label>
                            <input
                                type="text"
                                defaultValue={data.name}
                                className="border border-dashed rounded px-2 py-1 text-xs w-full"
                            />
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="space-y-1">
                            <label className="text-[11px] text-gray-600">Phone</label>
                            <input
                                type="text"
                                defaultValue={data.phone}
                                className="border border-dashed rounded px-2 py-1 text-xs w-full"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] text-gray-600">Status</label>
                            <select className="border border-dashed rounded px-2 py-1 text-xs w-full" defaultValue={data.status}>
                                <option>Active</option>
                                <option>Inactive</option>
                                <option>Suspended</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[11px] text-gray-600">Notes</label>
                        <textarea
                            rows="3"
                            defaultValue={data.notes}
                            className="border border-dashed rounded px-2 py-1 text-xs w-full resize-none"
                        />
                    </div>

                    <div className="flex gap-2 pt-2">
                        <button
                            type="submit"
                            className="border border-dashed rounded px-4 py-1.5 text-xs bg-gray-900 text-white"
                        >
                            Save (wireframe)
                        </button>
                        <button
                            type="button"
                            className="border border-dashed rounded px-3 py-1.5 text-xs bg-white hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
