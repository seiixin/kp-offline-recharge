import React from 'react';

export default function OfflineAgentModal({
    open,
    onClose,
    title,
    submitLabel = 'Submit',
    onSubmit,
    children,
}) {
    if (!open) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70">
            <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-950 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                    <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full px-2 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="px-4 py-4 space-y-4 text-[11px] text-slate-100">
                    {children}

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full border border-slate-700 px-3 py-1 text-[11px] text-slate-200 hover:border-slate-500 hover:bg-slate-900"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-full border border-emerald-500 bg-emerald-500 px-4 py-1 text-[11px] font-semibold text-slate-950 shadow hover:bg-emerald-400"
                        >
                            {submitLabel}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
