<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AgentProfile;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * AgentManagementController
 *
 * Admin tools to:
 * - view agents
 * - approve / deactivate agents
 * - enforce rules: agent/host cannot be coin seller, etc.
 */
class AgentManagementController extends Controller
{
    public function index(Request $request): Response
    {
        $agents = User::with('agentProfile', 'wallet')
            ->where('role', 'agent')
            ->orderBy('name')
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Admin/Agents/Index', [
            'agents' => $agents,
        ]);
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        // Ensure it's an agent
        if ($user->role !== 'agent') {
            abort(422, 'Selected user is not an agent.');
        }

        $data = $request->validate([
            'country'                  => ['nullable', 'string', 'max:50'],
            'preferred_payment_methods'=> ['nullable', 'array'],
            'preferred_payment_methods.*' => ['string', 'max:50'],
            'min_recharge_amount'      => ['nullable', 'numeric', 'min:0'],
            'max_recharge_amount'      => ['nullable', 'numeric', 'min:0'],
            'daily_limit_coins'        => ['nullable', 'integer', 'min:0'],
            'weekly_limit_coins'       => ['nullable', 'integer', 'min:0'],
            'is_active'                => ['required', 'boolean'],
            'can_process_withdrawals'  => ['required', 'boolean'],
            'can_sell_offline'         => ['required', 'boolean'],
            'notes'                    => ['nullable', 'string'],
        ]);

        $profile = AgentProfile::firstOrCreate(['user_id' => $user->id]);

        $profile->fill([
            'country'                  => $data['country'] ?? $profile->country,
            'preferred_payment_methods'=> $data['preferred_payment_methods'] ?? $profile->preferred_payment_methods,
            'min_recharge_amount'      => $data['min_recharge_amount'] ?? $profile->min_recharge_amount,
            'max_recharge_amount'      => $data['max_recharge_amount'] ?? $profile->max_recharge_amount,
            'daily_limit_coins'        => $data['daily_limit_coins'] ?? $profile->daily_limit_coins,
            'weekly_limit_coins'       => $data['weekly_limit_coins'] ?? $profile->weekly_limit_coins,
            'is_active'                => $data['is_active'],
            'can_process_withdrawals'  => $data['can_process_withdrawals'],
            'can_sell_offline'         => $data['can_sell_offline'],
            'notes'                    => $data['notes'] ?? $profile->notes,
        ])->save();

        return back()->with('success', 'Agent updated.');
    }
}
