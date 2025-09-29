<?php
namespace App\Repositories\Room;

use App\Models\Room;
use App\Repositories\BaseRepository;
use App\Repositories\Room\RoomRepositoryInterface;

class RoomRepository extends BaseRepository implements RoomRepositoryInterface
{
    public function getModel()
    {
        return Room::class;
    }

    public function create(array $data): Room
    {
        return $this->model->create($data);
    }

    public function update($id, $attributes = [])
    {
        $room = $this->model->findOrFail($id);
        $room->update($attributes);
        return $room;
    }

    public function delete($id)
    {
        $room = $this->model->findOrFail($id);
        return $room->delete();
    }

    public function find($id)
    {
        return $this->model->with(['type', 'equipments', 'schedules'])->findOrFail($id);
    }

    public function findByRoomId(int $id): Room
    {
        return $this->model->where('id', $id)->firstOrFail();
    }

    public function findByRoomIdOrFail(int $id): Room
    {
        return $this->model->findOrFail($id);
    }

    public function findByRoomName(string $roomname): ?Room
    {
        return $this->model->where('room_name', $roomname)->first();
    }

    public function searchRoom(array $filters)
    {
        $query = $this->model->query();
        if (! empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }
        if (! empty($filters['type_id'])) {
            $query->where('type_id', $filters['type_id']);
        }
        if (! empty($filters['type_name'])) {
            $query->wherehas('type_name', $filters['type_name']);
        }
        if (! empty($filters['q'])) {
            $q = $filters['q'];
            $query->where(function ($sub) use ($q) {
                $sub->where('room_name', 'like', "%{$q}%");
            });
        }
    $perPage = isset($filters['per_page']) ? (int)$filters['per_page'] : 10;
    $page = isset($filters['page']) ? (int)$filters['page'] : null;
    // Laravel paginate($perPage, ['*'], 'page', $page)
    return $query->orderBy('id', 'asc')->paginate($perPage, ['*'], 'page', $page);
    }
}
