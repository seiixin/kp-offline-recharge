<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * RoleSeeder
 *
 * Creates some sample users with different roles
 * (admin, agent, user, coin_seller) for testing.
 */
class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name'     => 'Admin User',
                'password' => Hash::make('password'),
                'role'     => 'admin',
            ]
        );

        // Agent
        User::firstOrCreate(
            ['email' => 'agent@example.com'],
            [
                'name'     => 'Sample Agent',
                'password' => Hash::make('password'),
                'role'     => 'agent',
            ]
        );

        // Coin seller
        User::firstOrCreate(
            ['email' => 'coinseller@example.com'],
            [
                'name'            => 'Sample Coin Seller',
                'password'        => Hash::make('password'),
                'role'            => 'coin_seller',
                'is_coin_seller'  => true,
            ]
        );

        // Normal user
        User::firstOrCreate(
            ['email' => 'user@example.com'],
            [
                'name'     => 'Sample Player',
                'password' => Hash::make('password'),
                'role'     => 'user',
            ]
        );
    }
}
