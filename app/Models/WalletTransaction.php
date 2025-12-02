<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * WalletTransaction
 *
 * Ledger of all coin/diamond movements:
 * - agent_recharge_sale
 * - user_recharge_via_agent
 * - withdrawal_request
 * - withdrawal_paid
 * - manual_adjustment
 * - coinsback_lucky_gift
 * etc.
 */
class WalletTransaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'wallet_id',
        'type',
        'direction', // 'credit' or 'debit'
        'coins_change',
        'diamonds_change',
        'coins_balance_after',
        'diamonds_balance_after',
        'source', // 'online_recharge', 'offline_recharge', 'reward', 'system'
        'meta',
    ];

    protected $casts = [
        'coins_change'          => 'integer',
        'diamonds_change'       => 'integer',
        'coins_balance_after'   => 'integer',
        'diamonds_balance_after'=> 'integer',
        'meta'                  => 'array',
    ];

    public function wallet()
    {
        return $this->belongsTo(Wallet::class);
    }
}
