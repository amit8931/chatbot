<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ChatController;

Route::post('auth/register',[AuthController::class,'register']);
Route::post('auth/login',[AuthController::class,'login']);

Route::middleware('auth:api')->group(function () {
    Route::post('chats/{userId}',[ChatController::class,'start']);
    Route::get('chats/{chat}/messages',[ChatController::class,'messages']);
    Route::post('chats/{chat}/messages',[ChatController::class,'send']);
});
