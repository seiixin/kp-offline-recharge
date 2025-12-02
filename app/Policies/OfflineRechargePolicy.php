<?php

namespace App\Policies;

use App\Models\OfflineRecharge;
use App\Models\User;

class OfflineRechargePolicy
{
    public function viewAny(User $user): bool
    {
        // Admins see all, agents see their own.
        return $user->isAdmin() || $user->isAgent();
    }

    public function view(User $user, OfflineRecharge $recharge): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        if ($user->isAgent() && $recharge->agent_id === $user->id) {
            return true;
        }

        if ($user->isPlayer() && $recharge->user_id === $user->id) {
            return true;
        }

        return false;
    }

    public function create(User $user): bool
    {
        // Only active agents can create offline recharges.
        if (! $user->isAgent()) {
            return false;
        }

        $profile = $user->agentProfile;

        return $profile && $profile->is_active && $profile->can_sell_offline;
    }
}
