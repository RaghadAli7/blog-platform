<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminCommentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        abort_if(! $request->user()->is_admin, 403, 'Forbidden.');

        $query = Comment::with(['user:id,name', 'post:id,title,slug'])
            ->latest();

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        return response()->json($query->get());
    }

    public function updateStatus(Request $request, Comment $comment): JsonResponse
    {
        abort_if(! $request->user()->is_admin, 403, 'Forbidden.');

        $data = $request->validate([
            'status' => ['required', 'in:pending,approved,spam'],
        ]);

        $comment->update(['status' => $data['status']]);

        return response()->json(
            $comment->load(['user:id,name', 'post:id,title,slug'])
        );
    }
}