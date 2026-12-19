<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin user
        $admin = User::create([
            'name'     => 'Admin User',
            'email'    => 'admin@example.com',
            'password' => 'password',
            'is_admin' => true,
        ]);

        // Regular author
        $author = User::create([
            'name'     => 'John Doe',
            'email'    => 'john@example.com',
            'password' => 'password',
            'is_admin' => false,
        ]);

        // Categories
        $categories = collect([
            ['name' => 'Technology',  'description' => 'Latest tech news and tutorials.'],
            ['name' => 'Lifestyle',   'description' => 'Tips for everyday living.'],
            ['name' => 'Travel',      'description' => 'Stories from around the world.'],
        ])->map(fn ($c) => Category::create([
            'name'        => $c['name'],
            'slug'        => Str::slug($c['name']),
            'description' => $c['description'],
        ]));

        // Sample posts
        $samples = [
            [
                'title'    => 'Getting Started with React and TypeScript',
                'excerpt'  => 'A beginner-friendly guide to building modern web apps.',
                'body'     => "# Introduction\n\nReact and TypeScript are a powerful combination...\n\n## Setup\n\nRun `npm create vite@latest`.",
                'category' => 0,
            ],
            [
                'title'    => 'Why Laravel Is Still Relevant in 2026',
                'excerpt'  => 'A look at the Laravel ecosystem and its strengths.',
                'body'     => "# Laravel in 2026\n\nLaravel continues to evolve...\n\n## Key Features\n\n- Eloquent ORM\n- Sanctum\n- Queues",
                'category' => 0,
            ],
            [
                'title'    => '10 Habits for a Productive Morning',
                'excerpt'  => 'Small changes that make a big difference.',
                'body'     => "# Morning Routine\n\n1. Wake up early\n2. Hydrate\n3. Exercise",
                'category' => 1,
            ],
            [
                'title'    => 'A Weekend in Berlin',
                'excerpt'  => 'What to see and eat in Germany\'s capital.',
                'body'     => "# Berlin\n\nBerlin is a city of contrasts...\n\n## Must-See\n\n- Brandenburg Gate\n- Museum Island",
                'category' => 2,
            ],
        ];

        foreach ($samples as $sample) {
            Post::create([
                'user_id'      => $sample['category'] === 0 ? $admin->id : $author->id,
                'category_id'  => $categories[$sample['category']]->id,
                'title'        => $sample['title'],
                'slug'         => Str::slug($sample['title']),
                'excerpt'      => $sample['excerpt'],
                'body'         => $sample['body'],
                'published_at' => now(),
            ]);
        }
    }
}