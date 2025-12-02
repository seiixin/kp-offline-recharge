<?php

namespace App\Http\Requests\Agent;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

/**
 * TopUpWalletRequest
 *
 * For agent-initiated top-up requests (e.g. asking the official team
 * to load their wallet via offline payment).
 */
class TopUpWalletRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = Auth::user();

        return $user && method_exists($user, 'isAgent') && $user->isAgent();
    }

    public function rules(): array
    {
        return [
            'amount_paid'    => ['required', 'numeric', 'min:0.01'],
            'coins'          => ['required', 'integer', 'min:1'],
            'payment_method' => ['required', 'string', 'max:50'],
            'gateway'        => ['nullable', 'string', 'max:50'],
            'reference_no'   => ['nullable', 'string', 'max:100'],
            'notes'          => ['nullable', 'string'],
        ];
    }
}
