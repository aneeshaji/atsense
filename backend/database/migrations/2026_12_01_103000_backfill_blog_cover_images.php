<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Backfill cover images and default categories on older blog posts missing them.
     */
    public function up(): void
    {
        if (!Schema::hasTable('posts') || !Schema::hasColumn('posts', 'cover_image')) {
            return;
        }

        $images = [
            'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80',
            'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80',
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
            'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200&q=80',
            'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=1200&q=80',
            'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80',
            'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80',
            'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80',
            'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
        ];

        $posts = DB::table('posts')->orderBy('id')->get();
        foreach ($posts as $idx => $post) {
            $updates = [];
            if (empty($post->cover_image)) {
                $updates['cover_image'] = $images[$idx % count($images)];
            }
            if (Schema::hasColumn('posts', 'category') && empty($post->category)) {
                $updates['category'] = 'ATS Tips';
            }
            if (!empty($updates)) {
                DB::table('posts')->where('id', $post->id)->update($updates);
            }
        }
    }

    public function down(): void
    {
        // Keep backfilled cover images
    }
};
