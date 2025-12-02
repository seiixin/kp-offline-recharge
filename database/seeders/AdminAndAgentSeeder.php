<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\AgentProfile;
use App\Models\Wallet;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminAndAgentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // --- ADMIN ACCOUNT ---
        $admin = User::updateOrCreate(
            ['email' => 'admin@kittyparty.test'],
            [
                'name'     => 'KP Super Admin',
                'password' => Hash::make('password'),
                'role'     => 'admin',
                'is_offline_agent' => false,
                'is_coin_seller'   => false,
            ]
        );

        // --- AGENT ACCOUNT ---
        $agent = User::updateOrCreate(
            ['email' => 'agent@kittyparty.test'],
            [
                'name'     => 'Demo Offline Agent',
                'password' => Hash::make('password'),
                'role'     => 'agent',
                'is_offline_agent' => true,
                'is_coin_seller'   => false,
            ]
        );

        // Optional: basic AgentProfile for the agent
        AgentProfile::updateOrCreate(
            ['user_id' => $agent->id],
            [
                'country'          => 'Philippines',
                'payment_methods'  => json_encode(['gcash', 'bank_transfer']),
                'max_daily_limit'  => 1000000, // coins
                'notes'            => 'Demo agent profile seed.',
            ]
        );

        // Ensure wallets exist for admin + agent
        foreach ([$admin, $agent] as $user) {
            Wallet::firstOrCreate(
                ['user_id' => $user->id],
                [
                    'coins_balance'    => 0,
                    'diamonds_balance' => 0,
                ]
            );
        }
    }
}
