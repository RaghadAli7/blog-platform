<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $posts = Post::with(['author:id,name', 'category:id,name,slug'])
            ->whereNotNull('published_at')
            ->latest('published_at')
            ->paginate(10);

        return response()->json($posts);
    }

    public function show(Post $post): JsonResponse
    {
        $post->load(['author:id,name', 'category:id,name,slug']);

        return response()->json($post);
    }

    public function store(StorePostRequest $request): JsonResponse
    {
        $post = Post::create([
            ...$request->validated(),
            'user_id' => $request->user()->id,
        ]);

        return response()->json(
            $post->load(['author:id,name', 'category:id,name,slug']),
            201
        );
    }

    public function update(UpdatePostRequest $request, Post $post): JsonResponse
    {
        $this->authorize('update', $post);
        $post->update($request->validated());

        return response()->json(
            $post->load(['author:id,name', 'category:id,name,slug'])
        );
    }

    public function destroy(Post $post): JsonResponse
    {
        $this->authorize('delete', $post);
        $post->delete();

        return response()->json(null, 204);
    }
}