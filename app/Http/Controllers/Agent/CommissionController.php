<?php

namespace App\Http\Controllers\Agent;

use App\Http\Controllers\Controller;
use App\Models\AgentCommission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

/**
 * CommissionController
 *
 * Displays calculated commissions for the agent based on
 * the agency policy (diamonds income tiers).
 */
class CommissionController extends Controller
{
    public function index(Request $request): Response
    {
        $agent = Auth::user();

        $commissions = AgentCommission::where('agent_id', $agent->id)
            ->orderByDesc('period_start')
            ->paginate(20)
            ->withQueryString();

        $summary = [
            'total_diamonds' => AgentCommission::where('agent_id', $agent->id)->sum('diamonds_total'),
            'total_commission_diamonds' => AgentCommission::where('agent_id', $agent->id)->sum('diamonds_commission'),
            'total_cash_equivalent' => AgentCommission::where('agent_id', $agent->id)->sum('cash_equivalent'),
        ];

        return Inertia::render('Agent/Commissions/Index', [
            'auth'        => ['user' => $agent],
            'commissions' => $commissions,
            'summary'     => $summary,
        ]);
    }
}
