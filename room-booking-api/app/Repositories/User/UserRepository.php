<?php

namespace App\Repositories\User;

use App\Models\User;
use App\Repositories\BaseRepository;
use App\Repositories\User\UserRepositoryInterface;

class UserRepository extends BaseRepository implements UserRepositoryInterface
{
    public function getModel()
    {
        return User::class;
    }

    public function searchUsers(array $filters)
    {
        $userTable = $this->model->getTable();

        $query = $this->model
            ->with(['profile.department', 'profile.position'])
            ->leftJoin('user_profile as up', "$userTable.id", '=', 'up.user_id')
            ->leftJoin('department as d', 'up.department_id', '=', 'd.id')
            ->leftJoin('position as p', 'up.position_id', '=', 'p.id')
            ->select("$userTable.*");

        // Filter status
        if (!empty($filters['status'])) {
            $query->where("$userTable.status", $filters['status']);
        }

        // Filter department
        if (!empty($filters['department'])) {
            $query->where('d.department_name', 'like', '%' . $filters['department'] . '%');
        }

        // Filter position
        if (!empty($filters['position'])) {
            $query->where('p.position_name', 'like', '%' . $filters['position'] . '%');
        }

        // Filter keyword
        if (!empty($filters['keyword'])) {
            $query->where(function ($q) use ($filters, $userTable) {
                $q->where("$userTable.username", 'like', "%" . $filters['keyword'] . "%")
                    ->orWhere("$userTable.email", 'like', "%" . $filters['keyword'] . "%");
            });
        }

        // Sort
        $sortBy = $filters['sortBy'] ?? "$userTable.id";
        $sortDir = strtolower($filters['sortDir'] ?? 'asc');

        if (in_array($sortDir, ['asc', 'desc'])) {
            if ($sortBy === 'department_name') {
                $query->orderBy('d.department_name', $sortDir);
            } elseif ($sortBy === 'position_name') {
                $query->orderBy('p.position_name', $sortDir);
            } else {
                if (!str_contains($sortBy, '.')) {
                    $sortBy = "$userTable.$sortBy";
                }
                $query->orderBy($sortBy, $sortDir);
            }
        }

        // Pagination
        $page = $filters['page'] ?? 1;
        $size = $filters['size'] ?? 10;

        return $query->paginate($size, ["$userTable.*"], 'page', $page);
    }

    public function create(array $data): User
    {
        return $this->model->create($data);
    }

    public function findByEmail(string $email): ?User
    {
        return User::where('email', $email)->first();
    }

    public function findById(int $id): ?User
    {
        return User::find($id);
    }
    public function findByUsername(string $username): ?User
    {
        return User::where('username', $username)->first();
    }
    public function findByEmailAndPassword(string $email, string $password): ?User
    {
        return User::where('email', $email)->first();
    }

    public function update(int $id, array $attribute = []){
        return parent::update($id, $attribute);
    }
}
