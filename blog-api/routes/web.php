<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name'    => 'Blog Platform API',
        'version' => '1.0.0',
        'docs'    => '/api',
    ]);
});