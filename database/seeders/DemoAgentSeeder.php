<?php

namespace Database\Seeders;

use App\Models\AgentProfile;
use App\Models\User;
use App\Models\Wallet;
use Illuminate\Database\Seeder;

/**
 * DemoAgentSeeder
 *
 * Creates a demo agent profile + wallet for the sample agent user,
 * so you can immediately log in and test the Offline Agent module.
 */
class DemoAgentSeeder extends Seeder
{
    public function run(): void
    {
        /** @var User|null $agent */
        $agent = User::where('email', 'agent@example.com')->first();

        if (! $agent) {
            return;
        }

        $agent->role = 'agent';
        $agent->is_offline_agent = true;
        $agent->save();

        AgentProfile::firstOrCreate(
            ['user_id' => $agent->id],
            [
                'country'                  => 'PH',
                'preferred_payment_methods'=> ['gcash'],
                'min_recharge_amount'      => 0,
                'max_recharge_amount'      => null,
                'daily_limit_coins'        => null,
                'weekly_limit_coins'       => null,
                'is_active'                => true,
                'can_process_withdrawals'  => true,
                'can_sell_offline'         => true,
                'notes'                    => 'Demo agent profile',
            ]
        );

        Wallet::firstOrCreate(
            ['user_id' => $agent->id],
            [
                'coins'           => 1_000_000,
                'diamonds'        => 0,
                'locked_coins'    => 0,
                'locked_diamonds' => 0,
            ]
        );
    }
}
