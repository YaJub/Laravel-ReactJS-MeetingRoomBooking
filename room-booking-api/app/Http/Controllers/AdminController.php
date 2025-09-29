<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Http\Response\ApiResponse;


class AdminController extends Controller
{
    /**
     * Get all users (Admin only)
     */
    public function getAllUsers()
    {
        $users = User::select('id', 'username', 'email', 'role', 'created_at')
                    ->orderBy('created_at', 'desc')
                    ->get();

        return ApiResponse::success([
            'content' => $users,
            'total' => $users->count()
        ], 'Get all users successfully');
    }

    /**
     * Get user statistics (Admin only)
     */
    public function getUserStats()
    {
        $totalUsers = User::count();
        $adminCount = User::where('role', 'admin')->count();
        $userCount = User::where('role', 'user')->count();

        return ApiResponse::success([
            'total_users' => $totalUsers,
            'admin_count' => $adminCount,
            'user_count' => $userCount,
            'admin_percentage' => $totalUsers > 0 ? round(($adminCount / $totalUsers) * 100, 2) : 0
        ], 'Get user stats successfully');
    }

    /**
     * Update user role (Admin only)
     */
    public function updateUserRole(Request $request, $userId)
    {
        $request->validate([
            'role' => 'required|in:admin,user'
        ]);

        $user = User::findOrFail($userId);
        $user->update(['role' => $request->role]);

        return ApiResponse::success([
            'id' => $user->id,
            'username' => $user->username,
            'email' => $user->email,
            'role' => $user->role
        ], 'User role updated successfully');
    }

    /**
     * Delete user (Admin only)
     */
    public function deleteUser($userId)
    {
        $user = User::findOrFail($userId);
        
        // Prevent admin from deleting themselves
        if ($user->id === Auth::id()) {
            return ApiResponse::error('You cannot delete your own account', 400, null);
        }

        $user->delete();

        return ApiResponse::success(null, 'User deleted successfully');
    }

    /**
     * Admin dashboard data (Admin only)
     */
    public function dashboard()
    {
        $recentUsers = User::select('id', 'username', 'email', 'role', 'created_at')
                          ->orderBy('created_at', 'desc')
                          ->limit(5)
                          ->get();

        $stats = [
            'total_users' => User::count(),
            'admin_count' => User::where('role', 'admin')->count(),
            'user_count' => User::where('role', 'user')->count(),
            'recent_registrations' => User::where('created_at', '>=', now()->subDays(7))->count()
        ];

        return ApiResponse::success([
            'stats' => $stats,
            'recent_users' => $recentUsers
        ], 'Get dashboard successfully');
    }
}
