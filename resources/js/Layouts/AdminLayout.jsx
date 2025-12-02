import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function AdminLayout({ title, children }) {
    const { auth } = usePage().props;

    const navigation = [
        { name: 'Agents', href: '/admin/agents' },
        { name: 'Agent Top-ups', href: '/admin/agent-topups' },
        { name: 'Audit Logs', href: '/admin/audit' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                            {title || 'Admin'}
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Wireframe tools for managing agents and coins.
                        </p>
                    </div>

                    <div className="text-right text-xs text-gray-500">
                        <div className="font-medium text-gray-700">
                            {auth?.user?.name}
                        </div>
                        <div className="text-[11px] text-gray-400">
                            Admin
                        </div>
                    </div>
                </div>
            }
        >
            <Head title={title} />

            <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-6">
                    <aside className="w-52 shrink-0">
                        <nav className="space-y-1 text-sm">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="block px-3 py-2 rounded-md border border-dashed bg-white text-gray-700 text-xs hover:bg-gray-50"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </aside>

                    <main className="flex-1">
                        <div className="bg-white border border-dashed border-gray-200 rounded-lg p-4 sm:p-6">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
