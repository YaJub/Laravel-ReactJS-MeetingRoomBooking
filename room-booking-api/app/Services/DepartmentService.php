<?php

namespace App\Services;

use App\Repositories\Department\DepartmentRepositoryInterface;

class DepartmentService
{
    protected $departmentRepo;

    public function __construct(DepartmentRepositoryInterface $departmentRepo)
    {
        $this->departmentRepo = $departmentRepo;
    }

    public function getAllDepartments()
    {
        return $this->departmentRepo->getAll();
    }
}
