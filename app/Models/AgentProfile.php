<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * AgentProfile
 *
 * Per-agent configuration for the Offline Agent Module:
 * - country
 * - allowed payment gateways
 * - recharge/withdraw limits
 * - status flags
 */
class AgentProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'country',
        'preferred_payment_methods', // JSON array: ['gcash', 'bank', ...]
        'min_recharge_amount',
        'max_recharge_amount',
        'daily_limit_coins',
        'weekly_limit_coins',
        'is_active',
        'can_process_withdrawals',
        'can_sell_offline',
        'notes',
    ];

    protected $casts = [
        'preferred_payment_methods' => 'array',
        'is_active'                 => 'boolean',
        'can_process_withdrawals'   => 'boolean',
        'can_sell_offline'          => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
