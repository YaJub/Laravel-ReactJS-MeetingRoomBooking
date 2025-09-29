<?php
namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Services\AuthService;
use App\Http\Response\ApiResponse;

class AuthController extends Controller
{  
    public function __construct(private readonly AuthService $authService)
    {
    }

    public function register(RegisterRequest $request)
    {
        $payload = $this->authService->register($request);
        return ApiResponse::success($payload, 'Registered successfully', 201);
    }

    public function login(LoginRequest $request)
    {
        $payload = $this->authService->login($request);
        if (isset($payload['error'])) {
            return ApiResponse::error($payload['message'] ?? 'Login failed', $payload['status'] ?? 400, null);
        }
        return ApiResponse::success($payload, 'Login successful');
    }

    public function logout()
    {
        $user = request()->user();
        if ($user) {
            $user->tokens()->delete();
        }

        return ApiResponse::success(null, 'Successfully logged out');
    }

    public function refresh()
    {
        $user = request()->user();
        if (!$user) {
            return ApiResponse::error('Unauthorized', 401, null);
        }

        // Delete current token
        $user->currentAccessToken()->delete();
        
        // Create new token
        $token = $user->createToken('auth_token', ['*'], now()->addHours(1))->plainTextToken;

        return ApiResponse::success([
            'access_token' => $token,
            'token_type'   => 'Bearer',
            'expires_in'   => 3600, // 1 hour in seconds
            'user'         => [
                'id'    => $user->id,
                'username'  => $user->username,
                'email' => $user->email,
                'role'  => $user->role,
            ],
        ], 'Token refreshed');
    }

    public function me()
    {
        $user = request()->user();
        if (!$user) {
            return ApiResponse::error('Unauthorized', 401);
        }

        return ApiResponse::success([
            'user' => [
                'id'    => $user->id,
                'username'  => $user->username,
                'email' => $user->email,
                'role'  => $user->role,
            ],
        ], 'User info');
    }
}
