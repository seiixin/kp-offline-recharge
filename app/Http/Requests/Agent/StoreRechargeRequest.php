<?php

namespace App\Http\Requests\Agent;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class StoreRechargeRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = Auth::user();

        return $user && method_exists($user, 'isAgent') && $user->isAgent();
    }

    public function rules(): array
    {
        return [
            'user_id'        => ['required', 'exists:users,id'],
            'coins'          => ['required', 'integer', 'min:1'],
            'amount_paid'    => ['nullable', 'numeric', 'min:0'],
            'payment_method' => ['nullable', 'string', 'max:50'],
            'reference_no'   => ['nullable', 'string', 'max:100'],
            'country'        => ['nullable', 'string', 'max:50'],
            'notes'          => ['nullable', 'string'],
        ];
    }
}
