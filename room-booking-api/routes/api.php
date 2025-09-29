<?php

use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\PositionController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\RoomController;



Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])->name('login');
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::post('/refresh', [AuthController::class, 'refresh'])->middleware('auth:sanctum');
Route::get('/me', [AuthController::class, 'me'])->middleware('auth:sanctum');

// Admin only routes
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/admin/dashboard', [AdminController::class, 'dashboard']);
    Route::get('/admin/users', [AdminController::class, 'getAllUsers']);
    Route::get('/admin/stats', [AdminController::class, 'getUserStats']);
    Route::put('/admin/users/{userId}/role', [AdminController::class, 'updateUserRole']);
    Route::delete('/admin/users/{userId}', [AdminController::class, 'deleteUser']);

    // Rooms (Admin CRUD)
    Route::post('/admin/rooms', [RoomController::class, 'store']);
    Route::put('/admin/rooms/{id}', [RoomController::class, 'update']);
    Route::delete('/admin/rooms/{id}', [RoomController::class, 'destroy']);

    // Department (Admin CRUD)
    Route::get('/admin/departments', [DepartmentController::class, 'index']);

    // Positions (Admin CRUD)
    Route::get('/admin/positions', [PositionController::class, 'index']);

    // Users (Admin CRUD)
    Route::get('/admin/users', [UserController::class, 'index']);
    Route::get('/admin/users/{id}', [UserController::class, 'show']);
    Route::post('/admin/users', [UserController::class, 'store']);
    Route::put('/admin/users/{id}', [UserController::class, 'update']);
});

// User routes (both admin and user can access)
Route::middleware(['auth:sanctum'])->group(function () {
    // Add user routes here
});

// Public room endpoints (no auth required)
Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{id}', [RoomController::class, 'show']);
