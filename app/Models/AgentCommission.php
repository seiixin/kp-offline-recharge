<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * AgentCommission
 *
 * Commission computation for agents based on diamonds income,
 * following the agency policy table (percentage tiers).
 */
class AgentCommission extends Model
{
    use HasFactory;

    protected $fillable = [
        'agent_id',
        'period_start',
        'period_end',
        'diamonds_total',
        'percentage',
        'diamonds_commission',
        'cash_equivalent',
        'status', // pending, approved, paid
        'notes',
        'meta',
    ];

    protected $casts = [
        'period_start'        => 'date',
        'period_end'          => 'date',
        'diamonds_total'      => 'integer',
        'percentage'          => 'decimal:2',
        'diamonds_commission' => 'integer',
        'cash_equivalent'     => 'decimal:2',
        'meta'                => 'array',
    ];

    public function agent()
    {
        return $this->belongsTo(User::class, 'agent_id');
    }
}
