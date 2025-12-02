<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

/**
 * User model extended for Offline Agent Module.
 *
 * This still works as a normal Breeze user model,
 * but adds role + relationships to wallets, agent profile,
 * offline recharges, withdrawals, commissions, etc.
 */
class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * Mass assignable attributes.
     *
     * NOTE: Make sure your users table has a matching "role" column.
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role', // 'user', 'agent', 'admin', 'coin_seller', etc.
    ];

    /**
     * Hidden attributes for serialization.
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Attribute casting.
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password'          => 'hashed',
    ];

    // ─────────────────────────────────────────────
    // Role helpers
    // ─────────────────────────────────────────────

    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    public function isAgent(): bool
    {
        return $this->role === 'agent';
    }

    public function isCoinSeller(): bool
    {
        return $this->role === 'coin_seller';
    }

    public function isPlayer(): bool
    {
        return $this->role === 'user' || $this->role === null;
    }

    // ─────────────────────────────────────────────
    // Relationships
    // ─────────────────────────────────────────────

    public function agentProfile()
    {
        return $this->hasOne(AgentProfile::class);
    }

    public function wallet()
    {
        return $this->hasOne(Wallet::class);
    }

    public function offlineRechargesAsAgent()
    {
        return $this->hasMany(OfflineRecharge::class, 'agent_id');
    }

    public function offlineRechargesAsUser()
    {
        return $this->hasMany(OfflineRecharge::class, 'user_id');
    }

    public function withdrawalsAsUser()
    {
        return $this->hasMany(Withdrawal::class, 'user_id');
    }

    public function withdrawalsAsAgent()
    {
        return $this->hasMany(Withdrawal::class, 'agent_id');
    }

    public function agentTopUps()
    {
        return $this->hasMany(AgentTopUp::class, 'agent_id');
    }

    public function commissions()
    {
        return $this->hasMany(AgentCommission::class, 'agent_id');
    }
}
