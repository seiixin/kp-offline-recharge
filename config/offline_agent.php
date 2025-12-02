\
    <?php

    return [

        /*
        |--------------------------------------------------------------------------
        | KittyParty Offline Agent – Core Config
        |--------------------------------------------------------------------------
        |
        | Centralized configuration for the Offline Recharge Agent module:
        | commissions, limits, security flags, and coin/diamond conversion.
        |
        */

        'commissions' => [

            // Base conversion – from docs: 11,200 diamonds = 1 USD.
            'diamonds_per_usd' => 11200,

            // Agency accumulated diamond income tiers (example from spec).
            'agency_tiers' => [
                [
                    'min_diamonds' => 56000,
                    'max_diamonds' => 1_120_000,
                    'percentage'   => 8,
                ],
                [
                    'min_diamonds' => 1_120_000,
                    'max_diamonds' => 2_800_000,
                    'percentage'   => 11,
                ],
                [
                    'min_diamonds' => 2_800_000,
                    'max_diamonds' => 5_600_000,
                    'percentage'   => 15,
                ],
                [
                    'min_diamonds' => 5_600_000,
                    'max_diamonds' => 28_000_000,
                    'percentage'   => 19,
                ],
                [
                    'min_diamonds' => 28_000_000,
                    'max_diamonds' => 56_000_000,
                    'percentage'   => 22,
                ],
                [
                    'min_diamonds' => 56_000_000,
                    'max_diamonds' => null, // no upper limit
                    'percentage'   => 25,
                ],
            ],

            // How often the system computes & sends agent salary (diamonds).
            'payout_schedule' => [
                'type' => 'semi_monthly', // 1–15, 16–end of month
                'days' => [16, 1],       // 16th of current month, 1st of next month
            ],
        ],

        'withdrawals' => [
            // For online official withdrawals (not per-agent cash-out).
            'min_official_withdrawal_usd' => 100,
            'official_withdrawal_day'     => 'monday',   // batch processing day

            // Agent commissions withdrawal rules.
            'agent_withdrawal_frequency'  => 'weekly',
            'agent_min_withdrawal_usd'    => 10,
        ],

        'coin_bonus_table' => [
            // From Offline Recharge (CoinSeller) bonus table.
            [
                'usd'              => 500,
                'coins'            => 3_500_000,
                'bonus_percentage' => 15.00,
            ],
            [
                'usd'              => 1_000,
                'coins'            => 7_000_000,
                'bonus_percentage' => 20.00,
            ],
            [
                'usd'              => 2_000,
                'coins'            => 14_000_000,
                'bonus_percentage' => 25.00,
            ],
            [
                'usd'              => 3_000,
                'coins'            => 21_000_000,
                'bonus_percentage' => 27.00,
            ],
            [
                'usd'              => 5_000,
                'coins'            => 35_000_000,
                'bonus_percentage' => 29.00,
            ],
        ],

        'limits' => [
            // Hard rules from the spec.
            'agent_can_join_events'           => false,
            'agent_can_be_host'               => false,
            'agent_can_be_coin_seller'        => false,
            'coin_seller_can_be_agent'        => false,
            'coin_seller_can_be_host'         => false,
            'offline_account_can_join_events' => false,

            // Safety caps (you can enforce via Policies/Services).
            'max_daily_offline_recharge_usd'  => 10_000,
            'max_single_recharge_usd'         => 5_000,
        ],

        'security' => [
            'enable_fake_coin_detection' => true,

            // Classify all transaction sources explicitly (for audit tagging).
            'allowed_sources' => [
                'online_recharge',       // Google/Apple or online link
                'offline_recharge',      // agent / coin seller
                'reward',                // events, tasks, achievements
                'adjustment',            // manual admin corrections
            ],

            // If suspicious pattern is detected:
            'auto_ban_on_fake_coin'    => true,
            'notify_user_on_ban'       => true,
            'notify_admin_on_fake_coin'=> true,
        ],

        'wallet' => [
            // From docs: 1,000 coins = 800 diamonds (80%).
            'coins_to_diamonds_rate' => 0.8,        // 1 coin = 0.8 diamonds

            // Diamonds → USD (based on 11,200 diamonds = 1 USD).
            'diamonds_to_usd_rate'   => 1 / 11200,  // ≈ 0.0000892857

            // Default currency for reporting.
            'reporting_currency'     => 'USD',
        ],

        'notifications' => [
            'high_priority_coin_return_requests' => true,
        ],
    ];
