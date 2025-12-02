<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * OfflineRecharge
 *
 * Represents a transaction where an Offline Agent recharges a player's account
 * using an offline payment method (GCash, bank transfer, etc.).
 */
class OfflineRecharge extends Model
{
    use HasFactory;

    protected $fillable = [
        'agent_id',
        'user_id',
        'coins',
        'amount_paid',
        'payment_method',
        'reference_no',
        'country',
        'status',      // pending, completed, cancelled
        'created_via', // 'panel' or 'link'
        'meta',
    ];

    protected $casts = [
        'coins'       => 'integer',
        'amount_paid' => 'decimal:2',
        'meta'        => 'array',
    ];

    public function agent()
    {
        return $this->belongsTo(User::class, 'agent_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
