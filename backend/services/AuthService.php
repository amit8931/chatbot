<?php

namespace App\Services;

use App\Models\User;

class AuthService
{
    public function register(array $data)
    {
        return User::create([
            'name'=>$data['name'],
            'email'=>$data['email'],
            'password'=>bcrypt($data['password'])
        ]);
    }

    public function login(array $credentials)
    {
        if (!$token = auth()->attempt($credentials)) {
            throw new \Exception('Invalid credentials');
        }

        return [
            'access_token'=>$token,
            'expires_in'=>auth()->factory()->getTTL()*60
        ];
    }
}
