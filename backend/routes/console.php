<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Drip email sequence — runs daily at 09:00 IST (UTC+5:30 = 03:30 UTC).
// Domain move announcement (Dec 17 – Dec 20, 2026 IST) — runs every 30 min sending up to 50 un-notified customers/run.
// IMPORTANT: Scheduled tasks fire automatically when cPanel calls `php artisan schedule:run` every minute:
//   * * * * * /usr/local/bin/ea-php82 /home/yhlnnntq/atsense.in/api/artisan schedule:run >> /dev/null 2>&1
// Or run domain notice directly via cPanel cron (command auto-stops after Dec 20):
//   */30 * * * * /usr/local/bin/ea-php82 /home/yhlnnntq/atsense.in/api/artisan domain:notify-move --limit=50 >> /home/yhlnnntq/atsense.in/api/storage/logs/domain-notice-cron.log 2>&1
Schedule::command('drip:send')->dailyAt('03:30');
Schedule::command('domain:notify-move --limit=50')
    ->everyThirtyMinutes()
    ->when(fn () => now('Asia/Kolkata')->between('2026-12-17 00:00:00', '2026-12-20 23:59:59'))
    ->withoutOverlapping()
    ->appendOutputTo(storage_path('logs/domain-notice-cron.log'));

