<?php

namespace App\Services;

use App\Models\CoinAuditLog;
use App\Models\User;
use App\Models\WalletTransaction;

class CoinSecurityService
{
    /**
     * Log a suspicious or informational coin-related event.
     */
    public function log(
        ?User $user,
        ?WalletTransaction $transaction,
        string $issueType,
        string $message,
        string $severity = 'info',
        ?string $sourceType = null,
        ?int $sourceId = null,
        array $meta = []
    ): CoinAuditLog {
        return CoinAuditLog::create([
            'user_id'              => $user?->id,
            'wallet_id'            => $transaction?->wallet_id,
            'wallet_transaction_id'=> $transaction?->id,
            'source_type'          => $sourceType,
            'source_id'            => $sourceId,
            'issue_type'           => $issueType,
            'message'              => $message,
            'severity'             => $severity,
            'meta'                 => $meta,
        ]);
    }

    /**
     * Convenience helper for logging fake coin detection.
     */
    public function logFakeCoins(
        ?User $user,
        ?WalletTransaction $transaction,
        string $message,
        array $meta = []
    ): CoinAuditLog {
        return $this->log(
            $user,
            $transaction,
            issueType: 'fake_coins',
            message: $message,
            severity: 'critical',
            sourceType: $transaction?->source,
            sourceId: null,
            meta: $meta
        );
    }

    /**
     * Mark an audit log as resolved.
     */
    public function resolve(CoinAuditLog $log, ?string $note = null): CoinAuditLog
    {
        $log->resolved_at = now();
        $meta = $log->meta ?? [];
        if ($note) {
            $meta['resolution_note'] = $note;
        }
        $log->meta = $meta;
        $log->save();

        return $log;
    }
}
