<?php

namespace App\Http\Requests\Agent;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class UpdateWithdrawalStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = Auth::user();

        return $user && method_exists($user, 'isAgent') && $user->isAgent();
    }

    public function rules(): array
    {
        return [
            'status'    => ['required', 'in:processing,paid,rejected'],
            'proof_url' => ['nullable', 'string', 'max:255'],
            'remarks'   => ['nullable', 'string'],
        ];
    }
}
