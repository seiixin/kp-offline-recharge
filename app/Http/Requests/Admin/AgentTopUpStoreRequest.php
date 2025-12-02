<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class AgentTopUpStoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = Auth::user();

        return $user && method_exists($user, 'isAdmin') && $user->isAdmin();
    }

    public function rules(): array
    {
        return [
            'agent_id'      => ['required', 'exists:users,id'],
            'coins'         => ['required', 'integer', 'min:1'],
            'amount_paid'   => ['nullable', 'numeric', 'min:0'],
            'payment_method'=> ['nullable', 'string', 'max:50'],
            'reference_no'  => ['nullable', 'string', 'max:100'],
            'bonus_coins'   => ['nullable', 'integer', 'min:0'],
        ];
    }
}
