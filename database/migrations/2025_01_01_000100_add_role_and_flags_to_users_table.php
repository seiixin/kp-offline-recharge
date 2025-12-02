<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'role')) {
                $table->string('role')->default('user')->after('password');
            }

            if (! Schema::hasColumn('users', 'is_offline_agent')) {
                $table->boolean('is_offline_agent')->default(false)->after('role');
            }

            if (! Schema::hasColumn('users', 'is_coin_seller')) {
                $table->boolean('is_coin_seller')->default(false)->after('is_offline_agent');
            }
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'is_coin_seller')) {
                $table->dropColumn('is_coin_seller');
            }

            if (Schema::hasColumn('users', 'is_offline_agent')) {
                $table->dropColumn('is_offline_agent');
            }

            if (Schema::hasColumn('users', 'role')) {
                $table->dropColumn('role');
            }
        });
    }
};
