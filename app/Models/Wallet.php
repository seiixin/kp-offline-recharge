<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Wallet
 *
 * Generic wallet for both players and agents.
 * Holds coins and diamonds, plus optional locked balances.
 */
class Wallet extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'coins',
        'diamonds',
        'locked_coins',
        'locked_diamonds',
    ];

    protected $casts = [
        'coins'           => 'integer',
        'diamonds'        => 'integer',
        'locked_coins'    => 'integer',
        'locked_diamonds' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function transactions()
    {
        return $this->hasMany(WalletTransaction::class);
    }
}
