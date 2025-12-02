<?php

namespace Database\Factories;

use App\Models\OfflineRecharge;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<OfflineRecharge>
 */
class OfflineRechargeFactory extends Factory
{
    protected $model = OfflineRecharge::class;

    public function definition(): array
    {
        $coins   = $this->faker->numberBetween(1_000, 100_000);
        $amount  = $coins / 8_000; // approx based on doc: 8000 coins ~ $1

        return [
            'agent_id'       => User::factory()->agent(),
            'user_id'        => User::factory()->create(['role' => 'user']),
            'coins'          => $coins,
            'amount_paid'    => round($amount, 2),
            'payment_method' => $this->faker->randomElement(['gcash', 'bank', 'maya']),
            'reference_no'   => strtoupper($this->faker->bothify('ORC-######')),
            'country'        => 'PH',
            'status'         => 'completed',
            'created_via'    => 'panel',
            'meta'           => [
                'notes' => 'Sample offline recharge',
            ],
        ];
    }
}
