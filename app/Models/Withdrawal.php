<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Withdrawal
 *
 * Withdrawal requests from players that can be processed by Offline Agents
 * (via GCash / bank) or by the official team (weekly settlement).
 */
class Withdrawal extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'agent_id',
        'diamonds',
        'cash_amount',
        'method',
        'account_name',
        'account_number',
        'status',      // pending, processing, paid, rejected
        'proof_url',
        'remarks',
        'processed_at',
        'meta',
    ];

    protected $casts = [
        'diamonds'    => 'integer',
        'cash_amount' => 'decimal:2',
        'processed_at'=> 'datetime',
        'meta'        => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function agent()
    {
        return $this->belongsTo(User::class, 'agent_id');
    }
}
