<?php

namespace App\Http\Controllers;

use App\Http\Response\ApiResponse;
use App\Services\DepartmentService;

class DepartmentController extends Controller
{
    protected $departmentService;

    public function __construct(DepartmentService $departmentService)
    {
        $this->departmentService = $departmentService;
    }

    public function index()
    {
        $departments = $this->departmentService->getAllDepartments();
        return ApiResponse::success($departments, 'Department list retrieved successfully');
    }
}
