<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Services\AuthService;

class AuthController extends Controller
{
    public function register(RegisterRequest $request, AuthService $service)
    {
        $service->register($request->validated());
        return response()->json(['success'=>true]);
    }

    public function login(LoginRequest $request, AuthService $service)
    {
        return response()->json([
            'success'=>true,
            'data'=>$service->login($request->validated())
        ]);
    }
}
