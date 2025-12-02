<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AgentTopUp;
use App\Models\User;
use App\Models\Wallet;
use App\Models\WalletTransaction;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

/**
 * AgentTopUpController
 *
 * Admin tool to load coins into an agent's wallet
 * following the Offline Recharge table (USD -> coins + bonus).
 */
class AgentTopUpController extends Controller
{
    public function index(Request $request): Response
    {
        $topUps = AgentTopUp::with('agent')
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Admin/AgentTopUps/Index', [
            'topUps' => $topUps,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'agent_id'      => ['required', 'exists:users,id'],
            'coins'         => ['required', 'integer', 'min:1'],
            'amount_paid'   => ['nullable', 'numeric', 'min:0'],
            'payment_method'=> ['nullable', 'string', 'max:50'],
            'reference_no'  => ['nullable', 'string', 'max:100'],
            'bonus_coins'   => ['nullable', 'integer', 'min:0'],
        ]);

        $agent = User::where('role', 'agent')->findOrFail($data['agent_id']);

        DB::transaction(function () use ($data, $agent) {
            /** @var Wallet $wallet */
            $wallet = Wallet::lockForUpdate()->firstOrCreate([
                'user_id' => $agent->id,
            ]);

            $coinsToAdd  = $data['coins'] + ($data['bonus_coins'] ?? 0);
            $wallet->coins += $coinsToAdd;
            $wallet->save();

            $topUp = AgentTopUp::create([
                'agent_id'      => $agent->id,
                'coins'         => $data['coins'],
                'amount_paid'   => $data['amount_paid'] ?? 0,
                'payment_method'=> $data['payment_method'] ?? null,
                'reference_no'  => $data['reference_no'] ?? null,
                'bonus_coins'   => $data['bonus_coins'] ?? 0,
                'status'        => 'completed',
                'meta'          => [],
            ]);

            WalletTransaction::create([
                'wallet_id'             => $wallet->id,
                'type'                  => 'agent_top_up',
                'direction'             => 'credit',
                'coins_change'          => $coinsToAdd,
                'diamonds_change'       => 0,
                'coins_balance_after'   => $wallet->coins,
                'diamonds_balance_after'=> $wallet->diamonds,
                'source'                => 'system',
                'meta'                  => [
                    'top_up_id'     => $topUp->id,
                    'amount_paid'   => $data['amount_paid'] ?? null,
                    'payment_method'=> $data['payment_method'] ?? null,
                    'reference_no'  => $data['reference_no'] ?? null,
                ],
            ]);
        });

        return back()->with('success', 'Agent wallet topped up.');
    }
}
