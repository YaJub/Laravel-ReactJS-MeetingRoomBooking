<?php

namespace App\Services;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Repositories\User\UserRepositoryInterface;

class AuthService
{
    public function __construct(private readonly UserRepositoryInterface $users)
    {
    }

    public function register(RegisterRequest $request): array
    {
        $user = $this->users->create([
            'username' => $request->username,
            'email' => $request->email,
            'password' => bcrypt($request->password),
            'role' => $request->role ?? 'user',
        ]);

        $token = $user->createToken('auth_token', ['*'], now()->addHours(1))->plainTextToken;

        return [
            'message' => 'User registered successfully',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'expires_in' => 3600,
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'email' => $user->email,
                'role' => $user->role,
            ],
        ];
    }

    public function login(LoginRequest $request): array
    {
        $credentials = $request->only('email', 'password');

        if (!auth()->guard('web')->attempt($credentials)) {
            return [
                'error' => true,
                'status' => 401,
                'message' => 'Invalid login details',
            ];
        }

        $user = $this->users->findByEmail($request->email);

        $token = $user->createToken('auth_token', ['*'], now()->addHours(1))->plainTextToken;

        return [
            'access_token' => $token,
            'token_type' => 'Bearer',
            'expires_in' => 3600,
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'email' => $user->email,
                'role' => $user->role,
            ],
        ];
    }
}


