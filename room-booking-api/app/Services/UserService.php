<?php

namespace App\Services;

use App\Http\Response\ApiResponse;
use App\Repositories\User\UserRepositoryInterface;


class UserService
{
    protected $userRepo;

    public function __construct(UserRepositoryInterface $userRepo)
    {
        $this->userRepo = $userRepo;
    }

    public function getUsersWithFilter(array $filters)
    {
        $paginator = $this->userRepo->searchUsers($filters);

        $content = $paginator->map(function ($user) {
            return [
                'id' => $user->id,
                'username' => $user->username,
                'email' => $user->email,
                'status' => $user->status,
                'role' => $user->role,
                'department_name' => $user->profile->department->department_name ?? null,
                'position_name' => $user->profile->position->position_name ?? null,
            ];
        });

        return [
            'content' => $content,
            'totalPages' => $paginator->lastPage(),
            'totalElements' => $paginator->total(),
            'size' => $paginator->perPage(),
            'page' => $paginator->currentPage(),
            'empty' => $paginator->isEmpty(),
        ];
    }

    public function getUserDetail($id)
    {
        $user = $this->userRepo->findById($id);
        if (!$user) {
            return null;
        }

        $profile = $user->profile;

        return [
            'id' => $user->id,
            'full_name' => optional($profile)->full_name,
            'username' => $user->username,
            'email' => $user->email,
            'phone' => optional($profile)->phone,
            'role' => $user->role,
            'status' => $user->status,
            'address' => optional($profile)->address,
            'position_name' => optional($profile?->position)->position_name,
            'department_name' => optional($profile?->department)->department_name,
            'date_of_birth' => optional($profile?->date_of_birth)?->format('Y/m/d'),
            'created_at' => $user->created_at->format('Y/m/d H:i:s'),
            'updated_at' => $user->updated_at->format('Y/m/d H:i:s'),
        ];
    }

    public function createUser(array $data)
    {
        // Generate password
        $date_of_birth = $data['date_of_birth'] ?? now()->format('Ymd');
        $rawPassword = str_replace('-', '', $date_of_birth) . '_' . $data['username'];

        $user = $this->userRepo->create([
            'username' => $data['username'],
            'email' => $data['email'],
            'role' => $data['role'],
            'status' => 'active',
            'password' => $rawPassword,
        ]);

        $user->profile()->create([
            'full_name' => $data['full_name'],
            'phone' => $data['phone'] ?? null,
            'date_of_birth' => $data['date_of_birth'] ?? null,
            'department_id' => $data['department_id'],
            'position_id' => $data['position_id'],
            'address' => $data['address'] ?? null
        ]);

        return ApiResponse::success(
            $user->load('profile.department', 'profile.position'),
            "Create a new user successfully"
        );
    }

    public function updateUser(int $id, array $data)
    {
        // find user by id
        $user = $this->userRepo->findById($id);

        if (!$user) {
            return ApiResponse::error("User Not found", 404);
        }

        // update user
        $userData = [];

        if (isset($data['email'])) {
            $userData['email'] = $data['email'];
        }
        if (isset($data['role'])) {
            $userData['role'] = $data['role'];
        }
        if (isset($data['status'])) {
            $userData['status'] = $data['status'];
        }

        if (!empty($userData)) {
            $this->userRepo->update($id, $userData);
        }

        // Update profile
        $profileData = [];
        if (isset($data['full_name']))
            $profileData['full_name'] = $data['full_name'];
        if (isset($data['phone']))
            $profileData['phone'] = $data['phone'];
        if (isset($data['dob']))
            $profileData['dob'] = $data['dob'];
        if (isset($data['department_id']))
            $profileData['department_id'] = $data['department_id'];
        if (isset($data['position_id']))
            $profileData['position_id'] = $data['position_id'];
        if (isset($data['address']))
            $profileData['address'] = $data['address'];

        if (!empty($profileData)) {
            $user->profile()->update($profileData);
        }

        $user = $user->load('profile.department', 'profile.position');

        return ApiResponse::success($user, 'Update user successfully');
    }
}
