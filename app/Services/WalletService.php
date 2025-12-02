<?php

namespace App\Services;

use App\Models\Wallet;
use App\Models\WalletTransaction;
use Illuminate\Support\Facades\DB;

class WalletService
{
    /**
     * Credit coins and/or diamonds to the given wallet and write a ledger row.
     */
    public function credit(
        Wallet $wallet,
        int $coins = 0,
        int $diamonds = 0,
        string $type = '',
        string $source = 'system',
        array $meta = []
    ): WalletTransaction {
        return DB::transaction(function () use ($wallet, $coins, $diamonds, $type, $source, $meta) {
            $wallet->refresh();
            $wallet->coins    += $coins;
            $wallet->diamonds += $diamonds;
            $wallet->save();

            return WalletTransaction::create([
                'wallet_id'             => $wallet->id,
                'type'                  => $type,
                'direction'             => 'credit',
                'coins_change'          => $coins,
                'diamonds_change'       => $diamonds,
                'coins_balance_after'   => $wallet->coins,
                'diamonds_balance_after'=> $wallet->diamonds,
                'source'                => $source,
                'meta'                  => $meta,
            ]);
        });
    }

    /**
     * Debit coins and/or diamonds from the wallet (throws if insufficient).
     */
    public function debit(
        Wallet $wallet,
        int $coins = 0,
        int $diamonds = 0,
        string $type = '',
        string $source = 'system',
        array $meta = []
    ): WalletTransaction {
        return DB::transaction(function () use ($wallet, $coins, $diamonds, $type, $source, $meta) {
            $wallet->refresh();

            if ($wallet->coins < $coins || $wallet->diamonds < $diamonds) {
                abort(422, 'Insufficient wallet balance.');
            }

            $wallet->coins    -= $coins;
            $wallet->diamonds -= $diamonds;
            $wallet->save();

            return WalletTransaction::create([
                'wallet_id'             => $wallet->id,
                'type'                  => $type,
                'direction'             => 'debit',
                'coins_change'          => -$coins,
                'diamonds_change'       => -$diamonds,
                'coins_balance_after'   => $wallet->coins,
                'diamonds_balance_after'=> $wallet->diamonds,
                'source'                => $source,
                'meta'                  => $meta,
            ]);
        });
    }
}
