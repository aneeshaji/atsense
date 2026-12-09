<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class ActivityLogController extends Controller
{
    /**
     * GET /admin/activity-logs
     * Returns paginated activity logs with optional filters.
     */
    public function index(Request $request)
    {
        $query = ActivityLog::orderBy('created_at', 'desc');

        if ($request->filled('level') && $request->level !== 'all') {
            $query->where('level', $request->level);
        }

        if ($request->filled('action')) {
            $query->where('action', 'like', '%' . strtoupper($request->action) . '%');
        }

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('message', 'like', "%{$s}%")
                  ->orWhere('action', 'like', "%{$s}%")
                  ->orWhere('ip_address', 'like', "%{$s}%");
            });
        }

        if ($request->filled('date_from')) {
            $query->whereDate('created_at', '>=', $request->date_from);
        }

        if ($request->filled('date_to')) {
            $query->whereDate('created_at', '<=', $request->date_to);
        }

        $logs = $query->paginate($request->input('per_page', 50));

        return response()->json($logs);
    }

    /**
     * DELETE /admin/activity-logs
     * Purges all logs. Useful to clear noise.
     */
    public function purge(Request $request)
    {
        $count = ActivityLog::count();
        ActivityLog::truncate();

        ActivityLog::record(
            'LOGS_PURGED',
            "Admin purged {$count} activity log entries.",
            'warning',
            ['purged_count' => $count],
            $request,
            $request->user()?->id
        );

        return response()->json(['message' => "Purged {$count} log entries."]);
    }

    /**
     * GET /admin/cron-logs
     * Returns the latest runs from storage/logs/drip-cron.log with the newest run at the top.
     */
    public function cronLogs()
    {
        return response()->json($this->readGroupedCronLog('logs/drip-cron.log', 'Starting Drip Sequence'));
    }

    /**
     * GET /admin/domain-notice-logs
     * Returns the latest runs from storage/logs/domain-notice-cron.log with the newest run at the top.
     */
    public function domainNoticeLogs()
    {
        return response()->json($this->readGroupedCronLog('logs/domain-notice-cron.log', 'Starting Domain Move Notice'));
    }

    private function readGroupedCronLog(string $relativeStoragePath, string $blockPrefix): array
    {
        $displayPath = 'storage/' . ltrim($relativeStoragePath, '/');
        $logPath = storage_path($relativeStoragePath);
        if (!file_exists($logPath)) {
            return [
                'exists' => false,
                'path' => $displayPath,
                'updated_at' => null,
                'content' => '',
            ];
        }

        $raw = @file_get_contents($logPath) ?: '';
        $lines = preg_split("/\r\n|\n|\r/", trim($raw));
        $tailLines = array_slice($lines, -250);

        // Group into individual runs so newest run appears at the top while keeping lines in order inside each run
        $runs = [];
        $currentRun = [];
        foreach ($tailLines as $line) {
            if (str_starts_with($line, $blockPrefix) && !empty($currentRun)) {
                $runs[] = implode("\n", $currentRun);
                $currentRun = [$line];
            } else {
                $currentRun[] = $line;
            }
        }
        if (!empty($currentRun)) {
            $runs[] = implode("\n", $currentRun);
        }

        $orderedContent = implode("\n" . str_repeat('─', 48) . "\n", array_reverse($runs));

        return [
            'exists' => true,
            'path' => $displayPath,
            'updated_at' => date('c', filemtime($logPath)),
            'total_lines' => count($lines),
            'content' => $orderedContent,
        ];
    }
}
