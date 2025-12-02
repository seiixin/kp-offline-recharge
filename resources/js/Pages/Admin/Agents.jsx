import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import Swal from 'sweetalert2';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import OfflineAgentModal from '@/Components/OfflineAgentModal';

export default function AdminAgents() {
    const rows = [
        { id: 1, code: 'AGENT-001', name: 'Sample Agent', phone: '+63 900 000 0000', status: 'Active' },
    ];
const [showNewAgentModal, setShowNewAgentModal] = useState(false);


    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
                        Agents
                    </h2>
                    <p className="text-[11px] text-slate-400">
                        Directory of all offline recharge agents. Static mock data only.
                    </p>
                </div>
            }
        >
            <Head title="Admin · Agents" />

            <div className="space-y-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex gap-2 text-xs">
                        <input
                            type="text"
                            className="w-44 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-100 placeholder:text-slate-500"
                            placeholder="Search agent"
                        />
                        <select className="w-36 rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-100">
                            <option>Status · All</option>
                            <option>Active</option>
                            <option>Inactive</option>
                            <option>Suspended</option>
                        </select>
                    </div>

                    <button type="button" onClick={() => setShowNewAgentModal(true)} className="mt-1 inline-flex items-center justify-center rounded-full bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-slate-950 shadow hover:bg-emerald-400">
                        Add agent
                    </button>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/80">
                    <table className="min-w-full text-left text-[11px] text-slate-200">
                        <thead className="border-b border-slate-800/80 bg-slate-900/80 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                            <tr>
                                <th className="px-3 py-2">Code</th>
                                <th className="px-3 py-2">Name</th>
                                <th className="px-3 py-2">Phone</th>
                                <th className="px-3 py-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.id} className="border-t border-slate-800/60">
                                    <td className="px-3 py-2">{row.code}</td>
                                    <td className="px-3 py-2">{row.name}</td>
                                    <td className="px-3 py-2">{row.phone}</td>
                                    <td className="px-3 py-2">
                                        <span className="inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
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
    open={showNewAgentModal}
    onClose={() => setShowNewAgentModal(false)}
    title="Add offline agent"
    submitLabel="Create agent"
    onSubmit={() => {
        setShowNewAgentModal(false);
        Swal.fire({
            title: 'Agent created',
            text: ': offline agent profile would be created here.',
            icon: 'success',
            confirmButtonText: 'OK',
        });
    }}
>
    <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Agent code</label>
                <input
                    type="text"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="AGENT-001"
                />
            </div>
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Country</label>
                <input
                    type="text"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="Philippines"
                />
            </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Full name</label>
                <input
                    type="text"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="Agent name"
                />
            </div>
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Phone</label>
                <input
                    type="text"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="+63 900 000 0000"
                />
            </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Commission %</label>
                <input
                    type="number"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100"
                    placeholder="e.g. 10"
                />
            </div>
            <div>
                <label className="block text-[11px] font-medium text-slate-300">Status</label>
                <input
                    type="text"
                    disabled
                    value="Pending approval"
                    className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-[11px] text-slate-400"
                />
            </div>
        </div>
        <div>
            <label className="block text-[11px] font-medium text-slate-300">Flags & permissions</label>
            <p className="mt-1 text-[11px] text-slate-400">
                Example only: in the real build, this will map to <code>AgentProfile</code> flags like
                can_join_events, is_offline_agent, is_coin_seller, etc.
            </p>
        </div>
    </div>
</OfflineAgentModal>

        </AuthenticatedLayout>
    );
}
