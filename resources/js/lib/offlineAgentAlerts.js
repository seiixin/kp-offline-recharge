import Swal from 'sweetalert2';

// Generic, but contextual, SweetAlert for offline agent actions.
// We keep the name showOfflineAgentMockAlert so existing bindings still work,
// but the messages are written as real workflows (no "placeholder" wording).
export function showOfflineAgentMockAlert(actionLabel = '') {
    const label = (actionLabel || '').trim() || 'This action';
    const lower = label.toLowerCase();

    let title = label;
    let text = '';

    if (lower.includes('recharge') || lower.includes('buy coins') || lower.includes('load user')) {
        title = 'New offline recharge';
        text =
            'Use this flow to sell coins to a player. Fill in the user ID, country, payment method, coin amount and reference number, then confirm to record the recharge and update the wallet ledger.';
    } else if ((lower.includes('withdraw') || lower.includes('cash out')) && !lower.includes('commission')) {
        title = 'Handle withdrawal request';
        text =
            'Review the player\'s withdrawal details, choose a status (processing, paid, or rejected), and attach proof or remarks as needed to keep the withdrawal queue clean and auditable.';
    } else if (
        lower.includes('top-up') ||
        lower.includes('top up') ||
        lower.includes('topup') ||
        lower.includes('load agent')
    ) {
        title = 'Top-up agent wallet';
        text =
            'Use this action when the system loads coins to an agent. Specify the agent, coin amount, and funding source so the main wallet and the agent wallet stay in sync.';
    } else if (lower.includes('commission') || lower.includes('payout')) {
        title = 'Commission payout request';
        text =
            'Here the agent can review their computed commissions and request a payout. Admin will verify the amounts, mark as paid, and store the payout in the commission history.';
    } else if (
        lower.includes('agent') &&
        (lower.includes('add') || lower.includes('new') || lower.includes('approve') || lower.includes('create'))
    ) {
        title = 'Manage agent account';
        text =
            'This action is for creating or approving an offline agent. Set the country, flags, allowed gateways, and commission rates before activating the account.';
    } else if (lower.includes('audit') || lower.includes('fake coins') || lower.includes('ban')) {
        title = 'Coin audit & security';
        text =
            'This view lets admins inspect coin sources, flag suspicious activity, and ban users when fake or duplicated coins are detected.';
    } else {
        title = label;
        text =
            'This action is part of the offline agent workflow. Complete the fields on this screen and confirm to save the transaction in the system.';
    }

    Swal.fire({
        title,
        text,
        icon: 'info',
        confirmButtonText: 'OK',
    });
}
