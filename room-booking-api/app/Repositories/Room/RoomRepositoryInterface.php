<?php

namespace App\Repositories\Room;

use App\Models\Room;

interface RoomRepositoryInterface
{

    public function create(array $data);

    public function update($id, $attributes = []);

    public function delete($id);

    public function find($id);

    public function findByRoomId(int $id): Room;

    public function findByRoomIdOrFail(int $id): Room;

    public function findByRoomName(string $roomname): ?Room;

    public function searchRoom(array $filters);
}
