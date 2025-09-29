<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserUpdateRequest;
use App\Http\Response\ApiResponse;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\Request;
use App\Http\Requests\UserStoreRequest;

class UserController extends Controller
{
    protected $userService;

    public function __construct(UserService $userService)
    {
        $this->userService = $userService;
    }

    public function index(Request $request)
    {
        $filter = $request->only([
            'status',
            'keyword',
            'department',
            'position',
            'page',
            'size',
            'sortBy',
            'sortDir'
        ]);

        $data = $this->userService->getUsersWithFilter($filter);

        return ApiResponse::success($data, 'User list retrieved successfully');
    }

    public function show($id)
    {
        $data = $this->userService->getUserDetail($id);

        if (!$data) {
            return ApiResponse::error("User not found with id={$id}", 404, null);
        }

        return ApiResponse::success($data, "Get user with id={$id} successfully");
    }

    public function store(UserStoreRequest $request)
    {
        return $this->userService->createUser($request->validated());
    }

    public function update(UserUpdateRequest $request, $id)
    {
        return $this->userService->updateUser((int) $id, $request->validated());
    }
}
