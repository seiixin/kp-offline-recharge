<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Wallet;
use Illuminate\Database\Seeder;

/**
 * WalletSeeder
 *
 * Ensures every user has a wallet record.
 */
class WalletSeeder extends Seeder
{
    public function run(): void
    {
        User::chunk(100, function ($users) {
            foreach ($users as $user) {
                Wallet::firstOrCreate(
                    ['user_id' => $user->id],
                    [
                        'coins'           => 0,
                        'diamonds'        => 0,
                        'locked_coins'    => 0,
                        'locked_diamonds' => 0,
                    ]
                );
            }
        });
    }
}
