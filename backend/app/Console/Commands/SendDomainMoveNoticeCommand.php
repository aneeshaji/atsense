<?php

namespace App\Console\Commands;

use App\Models\ActivityLog;
use App\Models\ResumeLead;
use App\Services\PHPMailerService;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class SendDomainMoveNoticeCommand extends Command
{
    public const CAMPAIGN_START_IST = '2026-12-17 00:00:00';
    public const CAMPAIGN_END_IST   = '2026-12-22 23:59:59';

    protected $signature = 'domain:notify-move
        {--dry-run : Preview pending customers without sending emails}
        {--test= : Send a single test domain migration email}
        {--limit=100 : Maximum unique customers to notify per cron run}
        {--force : Run even outside the Dec 17 – Dec 22 campaign window}';

    protected $description = 'Notify existing customers in safe batches about moving from atsense.online to atsense.in (active Dec 17 – Dec 22)';

    public static function ensureTrackingColumn(): void
    {
        if (!Schema::hasTable('resume_leads') || Schema::hasColumn('resume_leads', 'domain_move_notified_at')) {
            return;
        }

        Schema::table('resume_leads', function (Blueprint $table) {
            $table->timestamp('domain_move_notified_at')->nullable()->after('drip_day7_sent_at');
        });

        if (Schema::hasTable('migrations')) {
            $migrationName = '2026_12_09_000001_add_domain_move_notified_at_to_resume_leads_table';
            if (!DB::table('migrations')->where('migration', $migrationName)->exists()) {
                $nextBatch = ((int) DB::table('migrations')->max('batch')) + 1;
                DB::table('migrations')->insert([
                    'migration' => $migrationName,
                    'batch'     => $nextBatch,
                ]);
            }
        }
    }

    public function handle(PHPMailerService $mailer)
    {
        self::ensureTrackingColumn();

        $testEmail = trim((string) $this->option('test'));
        $dryRun    = (bool) $this->option('dry-run');
        $force     = (bool) $this->option('force');
        $limit     = max(1, (int) $this->option('limit'));

        if ($testEmail !== '') {
            if (!filter_var($testEmail, FILTER_VALIDATE_EMAIL)) {
                $this->error("Invalid test email address: {$testEmail}");
                return Command::FAILURE;
            }
            $res = $mailer->sendDomainMigrationEmail($testEmail, 'Test Candidate');
            $this->line($res['success']
                ? "✓ Test domain move email sent to: {$testEmail}"
                : "✗ Test email failed for {$testEmail}: " . ($res['error'] ?? 'Unknown error'));
            return $res['success'] ? Command::SUCCESS : Command::FAILURE;
        }

        $now = Carbon::now();
        $istNow = $now->copy()->setTimezone('Asia/Kolkata');
        $istTime = $istNow->format('Y-m-d H:i:s');
        $this->info("Starting Domain Move Notice at {$istTime} IST ({$now->toDateTimeString()} UTC) (Dry Run: " . ($dryRun ? 'YES' : 'NO') . ", Limit: {$limit})");

        $start = Carbon::parse(self::CAMPAIGN_START_IST, 'Asia/Kolkata');
        $end   = Carbon::parse(self::CAMPAIGN_END_IST, 'Asia/Kolkata');

        if (!$force && !$dryRun && ($istNow->lt($start) || $istNow->gt($end))) {
            $this->info("Outside Dec 17 – Dec 22, 2026 campaign window ({$istTime} IST). Skipping send.");
            return Command::SUCCESS;
        }

        // Identify emails that have already received the notice across any lead row
        $alreadyNotifiedEmails = ResumeLead::whereNotNull('domain_move_notified_at')
            ->whereNotNull('email')
            ->pluck('email')
            ->map(fn ($e) => strtolower(trim((string) $e)))
            ->filter()
            ->unique()
            ->flip()
            ->all();

        // Collect all unique valid customer emails ordered newest-first
        $uniquePending = ResumeLead::whereNotNull('email')
            ->where('email', 'not like', 'unknown_%')
            ->orderByDesc('created_at')
            ->get(['id', 'name', 'email'])
            ->filter(function ($lead) use ($alreadyNotifiedEmails) {
                $norm = strtolower(trim((string) $lead->email));
                if (!filter_var($norm, FILTER_VALIDATE_EMAIL)) {
                    return false;
                }
                return !isset($alreadyNotifiedEmails[$norm]);
            })
            ->unique(fn ($lead) => strtolower(trim((string) $lead->email)))
            ->values();

        $totalPending = $uniquePending->count();
        $batch = $uniquePending->take($limit);

        $this->info("Found {$totalPending} pending unique customer(s); processing {$batch->count()} in this run.");

        $sent = 0;
        $failures = [];

        foreach ($batch as $lead) {
            $normalizedEmail = strtolower(trim((string) $lead->email));
            $displayName = trim((string) ($lead->name ?? '')) ?: 'there';

            if ($dryRun) {
                $this->line("  [DRY-RUN] Would notify: {$normalizedEmail} ({$displayName})");
                continue;
            }

            $result = $mailer->sendDomainMigrationEmail($normalizedEmail, $displayName);
            if ($result['success']) {
                ResumeLead::whereRaw('LOWER(TRIM(email)) = ?', [$normalizedEmail])
                    ->update(['domain_move_notified_at' => now()]);
                $sent++;
                $this->info("  ✓ Notified: {$normalizedEmail}");
            } else {
                $failures[] = [
                    'email' => $normalizedEmail,
                    'error' => $result['error'] ?? 'Unknown error',
                ];
                $this->warn("  ✗ Failed: {$normalizedEmail} (" . ($result['error'] ?? 'Unknown error') . ")");
            }
        }

        if (!$dryRun) {
            $failCount = count($failures);
            $remaining = max(0, $totalPending - $sent);
            ActivityLog::record(
                'DOMAIN_NOTICE_CRON_RUN',
                "Domain move notice batch completed: sent {$sent}/{$batch->count()}, remaining {$remaining}" . ($failCount > 0 ? " ({$failCount} failed)" : '.'),
                $failCount > 0 ? 'warning' : 'info',
                [
                    'sent'            => $sent,
                    'batch_attempted' => $batch->count(),
                    'remaining'       => $remaining,
                    'failures'        => $failures,
                ]
            );
        }

        $this->info("Domain Move Notice run completed.");
        return Command::SUCCESS;
    }
}
