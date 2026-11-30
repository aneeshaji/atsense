<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Drip email sequence — runs daily at 09:00 IST (UTC+5:30 = 03:30 UTC).
// IMPORTANT: This only fires when cPanel cron calls `php artisan schedule:run` every minute.
// cPanel cron command:
//   * * * * * /usr/local/bin/php /home/yhlnnntq/atsense.online/api/artisan schedule:run >> /home/yhlnnntq/atsense.online/api/storage/logs/schedule.log 2>&1
Schedule::command('drip:send')->dailyAt('03:30');

