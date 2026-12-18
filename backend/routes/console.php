<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Drip email sequence — runs daily at 09:00 IST (UTC+5:30 = 03:30 UTC).
// IMPORTANT: Scheduled tasks fire automatically when cPanel calls `php artisan schedule:run` every minute:
//   * * * * * /usr/local/bin/ea-php82 /home/yhlnnntq/atsense.in/api/artisan schedule:run >> /dev/null 2>&1
Schedule::command('drip:send')->dailyAt('03:30');

