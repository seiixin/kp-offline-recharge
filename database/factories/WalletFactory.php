<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Wallet;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Wallet>
 */
class WalletFactory extends Factory
{
    protected $model = Wallet::class;

    public function definition(): array
    {
        return [
            'user_id'         => User::factory(),
            'coins'           => $this->faker->numberBetween(0, 5_000_000),
            'diamonds'        => $this->faker->numberBetween(0, 1_000_000),
            'locked_coins'    => 0,
            'locked_diamonds' => 0,
        ];
    }
}
