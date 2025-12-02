<?php

namespace Database\Factories;

use App\Models\AgentProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<AgentProfile>
 */
class AgentProfileFactory extends Factory
{
    protected $model = AgentProfile::class;

    public function definition(): array
    {
        return [
            'user_id'                  => User::factory()->agent(),
            'country'                  => 'PH',
            'preferred_payment_methods'=> ['gcash', 'bank'],
            'min_recharge_amount'      => 0,
            'max_recharge_amount'      => null,
            'daily_limit_coins'        => $this->faker->boolean(70) ? 1_000_000 : null,
            'weekly_limit_coins'       => $this->faker->boolean(70) ? 5_000_000 : null,
            'is_active'                => true,
            'can_process_withdrawals'  => true,
            'can_sell_offline'         => true,
            'notes'                    => 'Auto-generated agent profile.',
        ];
    }
}
