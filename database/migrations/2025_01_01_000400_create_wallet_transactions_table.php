<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('wallet_transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('wallet_id')->constrained('wallets')->onDelete('cascade');
            $table->string('type')->nullable();
            $table->string('direction', 10)->nullable(); // credit / debit
            $table->bigInteger('coins_change')->default(0);
            $table->bigInteger('diamonds_change')->default(0);
            $table->bigInteger('coins_balance_after')->default(0);
            $table->bigInteger('diamonds_balance_after')->default(0);
            $table->string('source')->nullable(); // online_recharge/offline_recharge/etc.
            $table->json('meta')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('wallet_transactions');
    }
};
