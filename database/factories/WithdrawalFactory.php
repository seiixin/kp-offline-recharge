<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Withdrawal;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Withdrawal>
 */
class WithdrawalFactory extends Factory
{
    protected $model = Withdrawal::class;

    public function definition(): array
    {
        $diamonds = $this->faker->numberBetween(11_200, 112_000); // 1$ to 10$ approx
        $cash     = $diamonds / 11_200; // 11,200 diamonds = $1

        return [
            'user_id'        => User::factory(['role' => 'user']),
            'agent_id'       => null,
            'diamonds'       => $diamonds,
            'cash_amount'    => round($cash, 2),
            'method'         => $this->faker->randomElement(['gcash', 'bank']),
            'account_name'   => $this->faker->name(),
            'account_number' => $this->faker->numerify('09#########'),
            'status'         => 'pending',
            'proof_url'      => null,
            'remarks'        => null,
            'processed_at'   => null,
            'meta'           => [],
        ];
    }

    public function paid(): static
    {
        return $this->state(fn () => [
            'status'       => 'paid',
            'processed_at' => now(),
        ]);
    }

    public function rejected(): static
    {
        return $this->state(fn () => [
            'status' => 'rejected',
        ]);
    }
}
