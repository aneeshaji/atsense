<?php

use Database\Seeders\AdminUserSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('users') && Schema::hasColumn('users', 'is_admin')) {
            (new AdminUserSeeder())->run();
        }
    }

    public function down(): void
    {
        // Keep admin user intact
    }
};
