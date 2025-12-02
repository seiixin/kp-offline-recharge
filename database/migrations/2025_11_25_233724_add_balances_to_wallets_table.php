<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('wallets', function (Blueprint $table) {
            // Main coin / diamond balances for agent + (optionally) users
            $table->unsignedBigInteger('coins_balance')
                  ->default(0)
                  ->after('user_id');

            $table->unsignedBigInteger('diamonds_balance')
                  ->default(0)
                  ->after('coins_balance');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('wallets', function (Blueprint $table) {
            $table->dropColumn(['coins_balance', 'diamonds_balance']);
        });
    }
};
