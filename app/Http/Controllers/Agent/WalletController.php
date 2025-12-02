<?php

namespace App\Http\Controllers\Agent;

use App\Http\Controllers\Controller;
use App\Models\Wallet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

/**
 * WalletController
 *
 * Shows the agent their wallet:
 * - coins / diamonds balances
 * - transaction history (ledger)
 */
class WalletController extends Controller
{
    public function index(Request $request): Response
    {
        $agent = Auth::user();

        $wallet = $agent->wallet ?? Wallet::firstOrCreate([
            'user_id' => $agent->id,
        ]);

        $transactions = $wallet->transactions()
            ->latest()
            ->paginate(25)
            ->withQueryString();

        return Inertia::render('Agent/Wallet/Index', [
            'auth'         => ['user' => $agent],
            'wallet'       => $wallet,
            'transactions' => $transactions,
        ]);
    }
}
