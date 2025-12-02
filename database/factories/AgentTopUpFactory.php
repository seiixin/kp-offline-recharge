<?php

namespace Database\Factories;

use App\Models\AgentTopUp;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<AgentTopUp>
 */
class AgentTopUpFactory extends Factory
{
    protected $model = AgentTopUp::class;

    public function definition(): array
    {
        $coins       = $this->faker->randomElement([3_500_000, 7_000_000, 14_000_000]);
        $amountPaid  = match ($coins) {
            3_500_000  => 500,
            7_000_000  => 1_000,
            14_000_000 => 2_000,
            default    => 500,
        };
        $bonusCoins  = (int) round($coins * 0.15); // simple 15% bonus

        return [
            'agent_id'      => User::factory()->agent(),
            'coins'         => $coins,
            'amount_paid'   => $amountPaid,
            'payment_method'=> $this->faker->randomElement(['bank', 'gcash']),
            'reference_no'  => strtoupper($this->faker->bothify('TOPUP-######')),
            'bonus_coins'   => $bonusCoins,
            'status'        => 'completed',
            'meta'          => [],
        ];
    }
}
