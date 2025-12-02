<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends Factory<User>
 */
class UserFactory extends Factory
{
    protected $model = User::class;

    public function definition(): array
    {
        return [
            'name'              => $this->faker->name(),
            'email'             => $this->faker->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password'          => Hash::make('password'),
            'remember_token'    => Str::random(10),
            'role'              => 'user',
            'is_offline_agent'  => false,
            'is_coin_seller'    => false,
        ];
    }

    public function unverified(): static
    {
        return $this->state(fn () => [
            'email_verified_at' => null,
        ]);
    }

    public function admin(): static
    {
        return $this->state(fn () => [
            'role' => 'admin',
        ]);
    }

    public function agent(): static
    {
        return $this->state(fn () => [
            'role'             => 'agent',
            'is_offline_agent' => true,
        ]);
    }

    public function coinSeller(): static
    {
        return $this->state(fn () => [
            'role'           => 'coin_seller',
            'is_coin_seller' => true,
        ]);
    }
}
