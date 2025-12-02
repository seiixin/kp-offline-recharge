<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('agent_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->onDelete('cascade');
            $table->string('country')->nullable();
            $table->json('preferred_payment_methods')->nullable();
            $table->decimal('min_recharge_amount', 12, 2)->nullable();
            $table->decimal('max_recharge_amount', 12, 2)->nullable();
            $table->unsignedBigInteger('daily_limit_coins')->nullable();
            $table->unsignedBigInteger('weekly_limit_coins')->nullable();
            $table->boolean('is_active')->default(true);
            $table->boolean('can_process_withdrawals')->default(true);
            $table->boolean('can_sell_offline')->default(true);
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('agent_profiles');
    }
};
