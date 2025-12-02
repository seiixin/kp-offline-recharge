<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * CoinAuditLog
 *
 * Logs for anti-fake-coins mechanism. Each suspicious or important action
 * related to coins can be recorded here so admins can review:
 *
 * - suspicious_source
 * - attempted_fake_recharge
 * - reverse_transfer_request
 * - auto_ban_trigger
 */
class CoinAuditLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'wallet_id',
        'wallet_transaction_id',
        'source_type', // offline_recharge, online_recharge, reward, manual
        'source_id',
        'issue_type',  // suspicious, fake, reversal, info
        'message',
        'severity',    // info, warning, critical
        'resolved_at',
        'meta',
    ];

    protected $casts = [
        'resolved_at' => 'datetime',
        'meta'        => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function wallet()
    {
        return $this->belongsTo(Wallet::class);
    }

    public function walletTransaction()
    {
        return $this->belongsTo(WalletTransaction::class, 'wallet_transaction_id');
    }
}
