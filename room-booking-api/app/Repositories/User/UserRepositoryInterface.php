<?php

namespace App\Repositories\User;

use App\Models\User;

interface UserRepositoryInterface
{
    public function create(array $data): User;

    public function findByEmail(string $email): ?User;

    public function findById(int $id): ?User;

    public function findByUsername(string $username): ?User;

    public function findByEmailAndPassword(string $email, string $password): ?User;

    public function searchUsers(array $filters);

    public function update(int $id, array $data);
}


