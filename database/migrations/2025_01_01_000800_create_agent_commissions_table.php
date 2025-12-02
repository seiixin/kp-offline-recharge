<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('agent_commissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('agent_id')->constrained('users')->onDelete('cascade');
            $table->date('period_start')->nullable();
            $table->date('period_end')->nullable();
            $table->bigInteger('diamonds_total')->default(0);
            $table->decimal('percentage', 5, 2)->default(0);
            $table->bigInteger('diamonds_commission')->default(0);
            $table->decimal('cash_equivalent', 12, 2)->default(0);
            $table->string('status', 20)->default('pending'); // pending/approved/paid
            $table->text('notes')->nullable();
            $table->json('meta')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('agent_commissions');
    }
};
