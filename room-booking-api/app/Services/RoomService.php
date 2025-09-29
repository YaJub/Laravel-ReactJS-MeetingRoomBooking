<?php

namespace App\Services;

use App\Http\Requests\RoomStoreRequest;
use App\Repositories\Room\RoomRepositoryInterface;

class RoomService
{
    public function __construct(private readonly RoomRepositoryInterface $roomRepository) {}

    public function getAllRooms(array $filters)
    {
        $rooms = $this->roomRepository->searchRoom($filters);
        $transformedRooms = $rooms->getCollection()->map(function ($room) {
            return [
                'id'         => $room->id,
                'room_name'  => $room->room_name,
                'capacity'   => $room->capacity,
                'type_id'    => $room->type_id,
                'type_name'  => $room->type ? $room->type->type_name : null,
                'status'     => $room->status,
                'equipments' => $room->equipments
                                ? $room->equipments->pluck('equipment_name')->toArray()
                                : [],
                'created_at' => $room->created_at,
                'updated_at' => $room->updated_at,
            ];
        });
        return [
            'paginator' => $rooms,
            'data' => ['content' => $transformedRooms],
        ];
    }

    public function getRoomById($id)
    {
        return $this->roomRepository->find($id);
    }

    public function createRoom(RoomStoreRequest $request)
    {
        return $this->roomRepository->create($request->validated());
    }

    public function updateRoom($id, array $data)
    {
        return $this->roomRepository->update($id, $data);
    }

    public function deleteRoom($id)
    {
        return $this->roomRepository->delete($id);
    }
}
