<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('resume_leads') && !Schema::hasColumn('resume_leads', 'domain_move_notified_at')) {
            Schema::table('resume_leads', function (Blueprint $table) {
                $table->timestamp('domain_move_notified_at')->nullable()->after('drip_day7_sent_at');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('resume_leads') && Schema::hasColumn('resume_leads', 'domain_move_notified_at')) {
            Schema::table('resume_leads', function (Blueprint $table) {
                $table->dropColumn('domain_move_notified_at');
            });
        }
    }
};
