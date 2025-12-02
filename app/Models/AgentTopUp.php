<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * AgentTopUp
 *
 * Represents coins that the system (or official team) loads into an agent's wallet.
 * This can be via an "Offline Recharge Link" or manual admin action.
 */
class AgentTopUp extends Model
{
    use HasFactory;

    protected $fillable = [
        'agent_id',
        'coins',
        'amount_paid',
        'payment_method',
        'reference_no',
        'bonus_coins',
        'status', // pending, completed, cancelled
        'meta',
    ];

    protected $casts = [
        'coins'       => 'integer',
        'bonus_coins' => 'integer',
        'amount_paid' => 'decimal:2',
        'meta'        => 'array',
    ];

    public function agent()
    {
        return $this->belongsTo(User::class, 'agent_id');
    }
}
