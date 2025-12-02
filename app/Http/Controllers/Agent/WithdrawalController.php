<?php

namespace App\Http\Controllers\Agent;

use App\Http\Controllers\Controller;
use App\Models\Wallet;
use App\Models\WalletTransaction;
use App\Models\Withdrawal;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

/**
 * WithdrawalController
 *
 * Agents see a queue of withdrawals which they can:
 * - pick up (be assigned)
 * - mark as processing / paid / rejected
 */
class WithdrawalController extends Controller
{
    public function index(Request $request): Response
    {
        $agent = Auth::user();

        // Either unassigned withdrawals OR already assigned to this agent
        $withdrawals = Withdrawal::with('user')
            ->where(function ($q) use ($agent) {
                $q->whereNull('agent_id')
                  ->orWhere('agent_id', $agent->id);
            })
            ->whereIn('status', ['pending', 'processing'])
            ->orderByRaw("FIELD(status, 'pending', 'processing')")
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Agent/Withdrawals/Index', [
            'auth'        => ['user' => $agent],
            'withdrawals' => $withdrawals,
        ]);
    }

    public function updateStatus(Request $request, Withdrawal $withdrawal): RedirectResponse
    {
        $agent = Auth::user();

        $data = $request->validate([
            'status'    => ['required', 'in:processing,paid,rejected'],
            'proof_url' => ['nullable', 'string', 'max:255'],
            'remarks'   => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($withdrawal, $data, $agent) {
            if (in_array($withdrawal->status, ['paid', 'rejected'], true)) {
                abort(422, 'This withdrawal has already been finalized.');
            }

            // assign agent if none
            if (! $withdrawal->agent_id) {
                $withdrawal->agent_id = $agent->id;
            }

            $withdrawal->status = $data['status'];
            $withdrawal->proof_url = $data['proof_url'] ?? $withdrawal->proof_url;
            $withdrawal->remarks = $data['remarks'] ?? $withdrawal->remarks;

            if ($data['status'] === 'paid') {
                $withdrawal->processed_at = now();
            }

            $withdrawal->save();

            // NOTE:
            // In this simple version we assume diamonds were already locked/deducted
            // when the user created the withdrawal request on the main system.
            // If you want the agent portal to move diamonds -> cash here,
            // you can attach WalletTransaction logic as well.
        });

        return back()->with('success', 'Withdrawal updated.');
    }
}
