<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Withdrawal;

class WithdrawalPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin() || $user->isAgent();
    }

    public function view(User $user, Withdrawal $withdrawal): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        if ($user->isAgent() && $withdrawal->agent_id === $user->id) {
            return true;
        }

        if ($user->isPlayer() && $withdrawal->user_id === $user->id) {
            return true;
        }

        return false;
    }

    public function process(User $user, Withdrawal $withdrawal): bool
    {
        if (! $user->isAgent()) {
            return false;
        }

        $profile = $user->agentProfile;

        return $profile && $profile->is_active && $profile->can_process_withdrawals;
    }
}
