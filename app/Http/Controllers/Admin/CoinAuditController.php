<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CoinAuditLog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * CoinAuditController
 *
 * Admin view for CoinAuditLog to inspect:
 * - suspicious coin activity
 * - fake coins detection
 * - reversal attempts
 */
class CoinAuditController extends Controller
{
    public function index(Request $request): Response
    {
        $query = CoinAuditLog::with(['user', 'wallet', 'walletTransaction'])
            ->latest();

        if ($issueType = $request->input('issue_type')) {
            $query->where('issue_type', $issueType);
        }

        if ($severity = $request->input('severity')) {
            $query->where('severity', $severity);
        }

        $logs = $query->paginate(30)->withQueryString();

        return Inertia::render('Admin/Audit/Index', [
            'logs'        => $logs,
            'filters'     => [
                'issue_type' => $request->input('issue_type'),
                'severity'   => $request->input('severity'),
            ],
        ]);
    }
}
