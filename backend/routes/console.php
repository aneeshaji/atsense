<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Drip email sequence — runs daily at 09:00 IST (UTC+5:30 = 03:30 UTC).
// Domain move announcement (atsense.online -> atsense.in on Dec 20) — sends up to 50 un-notified customers/hour.
// IMPORTANT: Scheduled tasks fire automatically when cPanel calls `php artisan schedule:run` every minute:
//   * * * * * /usr/local/bin/ea-php82 /home/yhlnnntq/atsense.online/api/artisan schedule:run >> /dev/null 2>&1
// Or run domain notice directly via cPanel cron:
//   0 * * * * /usr/local/bin/ea-php82 /home/yhlnnntq/atsense.online/api/artisan domain:notify-move --limit=50 >> /home/yhlnnntq/atsense.online/api/storage/logs/domain-notice-cron.log 2>&1
Schedule::command('drip:send')->dailyAt('03:30');
Schedule::command('domain:notify-move --limit=50')
    ->hourly()
    ->withoutOverlapping()
    ->appendOutputTo(storage_path('logs/domain-notice-cron.log'));

