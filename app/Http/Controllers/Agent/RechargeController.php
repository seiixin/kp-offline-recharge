<?php

namespace App\Http\Controllers\Agent;

use App\Http\Controllers\Controller;
use App\Models\OfflineRecharge;
use App\Models\User;
use App\Models\Wallet;
use App\Models\WalletTransaction;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

/**
 * RechargeController
 *
 * Allows Offline Agents to:
 * - View their recharge history
 * - Create new offline recharges for players
 */
class RechargeController extends Controller
{
    public function index(Request $request): Response
    {
        $agent  = Auth::user();
        $wallet = $agent->wallet ?? Wallet::firstOrCreate(['user_id' => $agent->id]);

        $recharges = OfflineRecharge::with('user')
            ->where('agent_id', $agent->id)
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Agent/Recharges/Index', [
            'auth'      => ['user' => $agent],
            'wallet'    => $wallet,
            'recharges' => $recharges,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $agent = Auth::user();

        $data = $request->validate([
            'user_id'        => ['required', 'exists:users,id'],
            'coins'          => ['required', 'integer', 'min:1'],
            'amount_paid'    => ['nullable', 'numeric', 'min:0'],
            'payment_method' => ['nullable', 'string', 'max:50'],
            'reference_no'   => ['nullable', 'string', 'max:100'],
            'country'        => ['nullable', 'string', 'max:50'],
            'notes'          => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($data, $agent) {
            /** @var Wallet $agentWallet */
            $agentWallet = Wallet::lockForUpdate()->firstOrCreate([
                'user_id' => $agent->id,
            ]);

            if ($agentWallet->coins < $data['coins']) {
                abort(422, 'Insufficient agent coin balance.');
            }

            /** @var Wallet $userWallet */
            $userWallet = Wallet::lockForUpdate()->firstOrCreate([
                'user_id' => $data['user_id'],
            ]);

            // update balances
            $agentWallet->coins -= $data['coins'];
            $agentWallet->save();

            $userWallet->coins += $data['coins'];
            $userWallet->save();

            // log agent transaction (debit)
            WalletTransaction::create([
                'wallet_id'             => $agentWallet->id,
                'type'                  => 'agent_recharge_sale',
                'direction'             => 'debit',
                'coins_change'          => -$data['coins'],
                'diamonds_change'       => 0,
                'coins_balance_after'   => $agentWallet->coins,
                'diamonds_balance_after'=> $agentWallet->diamonds,
                'source'                => 'offline_recharge',
                'meta'                  => [
                    'user_id'        => $data['user_id'],
                    'amount_paid'    => $data['amount_paid'] ?? null,
                    'payment_method' => $data['payment_method'] ?? null,
                    'reference_no'   => $data['reference_no'] ?? null,
                ],
            ]);

            // log user transaction (credit)
            WalletTransaction::create([
                'wallet_id'             => $userWallet->id,
                'type'                  => 'user_recharge_via_agent',
                'direction'             => 'credit',
                'coins_change'          => $data['coins'],
                'diamonds_change'       => 0,
                'coins_balance_after'   => $userWallet->coins,
                'diamonds_balance_after'=> $userWallet->diamonds,
                'source'                => 'offline_recharge',
                'meta'                  => [
                    'agent_id'       => $agent->id,
                    'amount_paid'    => $data['amount_paid'] ?? null,
                    'payment_method' => $data['payment_method'] ?? null,
                    'reference_no'   => $data['reference_no'] ?? null,
                ],
            ]);

            // create OfflineRecharge record
            OfflineRecharge::create([
                'agent_id'       => $agent->id,
                'user_id'        => $data['user_id'],
                'coins'          => $data['coins'],
                'amount_paid'    => $data['amount_paid'] ?? 0,
                'payment_method' => $data['payment_method'] ?? null,
                'reference_no'   => $data['reference_no'] ?? null,
                'country'        => $data['country'] ?? null,
                'status'         => 'completed',
                'created_via'    => 'panel',
                'meta'           => [
                    'notes' => $data['notes'] ?? null,
                ],
            ]);
        });

        return redirect()
            ->route('agent.recharges.index')
            ->with('success', 'Recharge successful.');
    }
}
