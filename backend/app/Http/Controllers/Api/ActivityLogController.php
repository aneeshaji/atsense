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
        $logPath = storage_path('logs/drip-cron.log');
        if (!file_exists($logPath)) {
            return response()->json([
                'exists' => false,
                'path' => 'storage/logs/drip-cron.log',
                'updated_at' => null,
                'content' => '',
            ]);
        }

        $raw = @file_get_contents($logPath) ?: '';
        $lines = preg_split("/\r\n|\n|\r/", trim($raw));
        $tailLines = array_slice($lines, -250);

        // Group into individual runs so newest run appears at the top while keeping lines in order inside each run
        $runs = [];
        $currentRun = [];
        foreach ($tailLines as $line) {
            if (str_starts_with($line, 'Starting Drip Sequence') && !empty($currentRun)) {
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

        return response()->json([
            'exists' => true,
            'path' => 'storage/logs/drip-cron.log',
            'updated_at' => date('c', filemtime($logPath)),
            'total_lines' => count($lines),
            'content' => $orderedContent,
        ]);
    }
}
