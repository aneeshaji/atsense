<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

use App\Models\Post;

class PostController extends Controller
{
    private const SEO_SEED_MIGRATIONS = [
        '2026_12_01_100000_seed_growth_blog_posts',
        '2026_12_04_080000_seed_customer_seo_blogs',
        '2026_12_10_070000_seed_december_career_blogs',
        '2026_12_17_120000_seed_domain_launch_seo_blogs',
    ];

    /**
     * Automatically seed new SEO blog posts after FTP deployments where CLI migrations haven't run yet.
     */
    public static function ensureSeoPostsSynced(): void
    {
        static $syncedInProcess = false;
        if ($syncedInProcess) {
            return;
        }
        $syncedInProcess = true;

        try {
            if (Cache::get('atsense_seo_blogs_2026_12_17_synced')) {
                return;
            }
        } catch (\Throwable $e) {
            // Ignore cache read issues and fall back to migrations table check
        }

        try {
            if (!Schema::hasTable('posts') || !Schema::hasTable('migrations')) {
                return;
            }

            $latestMigration = '2026_12_17_120000_seed_domain_launch_seo_blogs';
            if (DB::table('migrations')->where('migration', $latestMigration)->exists()) {
                try {
                    Cache::forever('atsense_seo_blogs_2026_12_17_synced', true);
                } catch (\Throwable $e) {
                    // Ignore cache write errors
                }
                return;
            }

            (new \Database\Seeders\BlogPostSeeder())->run();

            $nextBatch = ((int) DB::table('migrations')->max('batch')) + 1;
            foreach (self::SEO_SEED_MIGRATIONS as $migration) {
                if (!DB::table('migrations')->where('migration', $migration)->exists()) {
                    DB::table('migrations')->insert([
                        'migration' => $migration,
                        'batch' => $nextBatch,
                    ]);
                }
            }

            try {
                Cache::forever('atsense_seo_blogs_2026_12_17_synced', true);
            } catch (\Throwable $e) {
                // Ignore cache write errors
            }
        } catch (\Throwable $e) {
            Log::warning('Auto SEO blog sync skipped: ' . $e->getMessage());
        }
    }

    // Admin: List all posts
    public function index()
    {
        self::ensureSeoPostsSynced();
        return response()->json(Post::orderBy('created_at', 'desc')->orderBy('id', 'desc')->paginate(25));
    }

    // AI: Generate Post
    public function generatePost(Request $request, \App\Services\AIService $aiService)
    {
        $validated = $request->validate([
            'topic' => 'required|string|max:500'
        ]);

        try {
            $data = $aiService->generateBlogPost($validated['topic']);
            return response()->json($data);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('AI Blog Gen Error: ' . $e->getMessage());
            return response()->json(['message' => 'Failed to generate post. ' . $e->getMessage()], 500);
        }
    }

    // Admin: Create new post
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:posts',
            'category' => 'nullable|string|max:100',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            'cover_image' => 'nullable|string',
            'is_published' => 'boolean'
        ]);

        // Auto-assign a related career cover image if omitted
        if (empty($validated['cover_image'])) {
            $fallbackCovers = [
                'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80',
                'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80',
                'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
                'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200&q=80',
                'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=1200&q=80',
                'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80',
            ];
            $validated['cover_image'] = $fallbackCovers[array_rand($fallbackCovers)];
        }

        // Automatically assign admin user as author if available
        $validated['author_id'] = $request->user() ? $request->user()->id : null;

        $post = Post::create($validated);
        return response()->json($post, 201);
    }

    // Admin: Get a specific post for editing
    public function show($id)
    {
        return response()->json(Post::findOrFail($id));
    }

    // Admin: Update post
    public function update(Request $request, $id)
    {
        $post = Post::findOrFail($id);
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:posts,slug,' . $id,
            'category' => 'nullable|string|max:100',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'meta_title' => 'nullable|string',
            'meta_description' => 'nullable|string',
            'cover_image' => 'nullable|string',
            'is_published' => 'boolean'
        ]);

        $post->update($validated);
        return response()->json($post);
    }

    // Admin: Delete post
    public function destroy($id)
    {
        Post::destroy($id);
        return response()->json(['message' => 'Post deleted successfully.']);
    }

    // Public: List only published posts
    public function indexPublic()
    {
        self::ensureSeoPostsSynced();
        return response()->json(
            Post::where('is_published', true)
                ->orderBy('created_at', 'desc')
                ->orderBy('id', 'desc')
                ->get()
        );
    }

    // Public: View single published post by slug or ID
    public function showPublic($slug)
    {
        self::ensureSeoPostsSynced();
        return response()->json(
            Post::where('is_published', true)
                ->where(function ($query) use ($slug) {
                    $query->where('slug', $slug);
                    if (is_numeric($slug)) {
                        $query->orWhere('id', (int) $slug);
                    }
                })
                ->firstOrFail()
        );
    }
}
