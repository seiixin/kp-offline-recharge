<?php

namespace App\Services;

use App\Models\OfflineRecharge;
use App\Models\User;
use App\Models\Wallet;
use Illuminate\Support\Facades\DB;

class RechargeService
{
    public function __construct(
        protected WalletService $walletService
    ) {}

    /**
     * Perform a full OfflineRecharge flow:
     * - debit coins from agent
     * - credit coins to user
     * - create OfflineRecharge record
     */
    public function performAgentRecharge(
        User $agent,
        int $userId,
        int $coins,
        ?float $amountPaid = null,
        ?string $paymentMethod = null,
        ?string $referenceNo = null,
        ?string $country = null,
        ?string $notes = null
    ): OfflineRecharge {
        return DB::transaction(function () use (
            $agent,
            $userId,
            $coins,
            $amountPaid,
            $paymentMethod,
            $referenceNo,
            $country,
            $notes
        ) {
            /** @var Wallet $agentWallet */
            $agentWallet = Wallet::lockForUpdate()->firstOrCreate([
                'user_id' => $agent->id,
            ]);

            /** @var Wallet $userWallet */
            $userWallet = Wallet::lockForUpdate()->firstOrCreate([
                'user_id' => $userId,
            ]);

            // debit from agent
            $this->walletService->debit(
                $agentWallet,
                coins: $coins,
                diamonds: 0,
                type: 'agent_recharge_sale',
                source: 'offline_recharge',
                meta: [
                    'user_id'        => $userId,
                    'amount_paid'    => $amountPaid,
                    'payment_method' => $paymentMethod,
                    'reference_no'   => $referenceNo,
                ]
            );

            // credit to user
            $this->walletService->credit(
                $userWallet,
                coins: $coins,
                diamonds: 0,
                type: 'user_recharge_via_agent',
                source: 'offline_recharge',
                meta: [
                    'agent_id'       => $agent->id,
                    'amount_paid'    => $amountPaid,
                    'payment_method' => $paymentMethod,
                    'reference_no'   => $referenceNo,
                ]
            );

            // offline recharge record
            return OfflineRecharge::create([
                'agent_id'       => $agent->id,
                'user_id'        => $userId,
                'coins'          => $coins,
                'amount_paid'    => $amountPaid ?? 0,
                'payment_method' => $paymentMethod,
                'reference_no'   => $referenceNo,
                'country'        => $country,
                'status'         => 'completed',
                'created_via'    => 'panel',
                'meta'           => [
                    'notes' => $notes,
                ],
            ]);
        });
    }
}
