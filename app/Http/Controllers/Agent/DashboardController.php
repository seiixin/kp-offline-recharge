<?php

namespace App\Http\Controllers\Agent;

use App\Http\Controllers\Controller;
use App\Models\OfflineRecharge;
use App\Models\Withdrawal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Agent Dashboard
 *
 * Main overview for Offline Agents:
 * - Wallet balance
 * - Quick stats (recharges / withdrawals)
 * - Recent activity
 */
class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $agent  = Auth::user();
        $wallet = $agent->wallet; // may be null if not yet created

        $rechargesCount = OfflineRecharge::where('agent_id', $agent->id)->count();

        $withdrawalsProcessed = Withdrawal::where('agent_id', $agent->id)
            ->where('status', 'paid')
            ->count();

        $recentRecharges = OfflineRecharge::with('user')
            ->where('agent_id', $agent->id)
            ->latest()
            ->limit(10)
            ->get();

        $recentWithdrawals = Withdrawal::with('user')
            ->where('agent_id', $agent->id)
            ->latest()
            ->limit(10)
            ->get();

        return Inertia::render('Agent/Dashboard', [
            'auth'               => ['user' => $agent],
            'wallet'             => $wallet,
            'rechargesCount'     => $rechargesCount,
            'withdrawalsCount'   => $withdrawalsProcessed,
            'recentRecharges'    => $recentRecharges,
            'recentWithdrawals'  => $recentWithdrawals,
        ]);
    }
}
