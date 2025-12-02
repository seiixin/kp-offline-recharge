<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

/**
 * StoreAgentRequest
 *
 * Used when promoting an existing user to an agent and configuring
 * their AgentProfile in one go.
 */
class StoreAgentRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = Auth::user();

        return $user && method_exists($user, 'isAdmin') && $user->isAdmin();
    }

    public function rules(): array
    {
        return [
            'user_id'                  => ['required', 'exists:users,id'],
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
        ];
    }
}
