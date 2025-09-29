<?php
namespace App\Http\Controllers;

use App\Http\Requests\RoomStoreRequest;
use App\Http\Requests\RoomUpdateRequest;
use App\Http\Response\ApiResponse;
use App\Services\RoomService;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    public function __construct(private readonly RoomService $roomService)
    {
    }

    /**
     * Public: List rooms with optional filters
     */

    public function index(Request $request)
    {
        $filters = $request->only(['status', 'type_name', 'type_id', 'q', 'per_page', 'page']);
        $result  = $this->roomService->getAllRooms($filters);
        return ApiResponse::paginated(
            $result['paginator'],
            $result['data'],
            'Get rooms successfully'
        );
    }

    /**
     * Public: Show single room with relations
     */
    public function show($id)
    {

        $room = $this->roomService->getRoomById($id);
        if (! $room) {
            return ApiResponse::error('Room not found', 404, (object)[]);
        }
        return ApiResponse::success($room->load('type'), 'Get room successfully');

    }

    /**
     * Admin: Create a new room
     */
    public function store(RoomStoreRequest $request)
    {
        $data = $request->all();
        // Validate thủ công nếu muốn, hoặc chỉ rely vào RoomStoreRequest để lấy data đã validate
        $room = $this->roomService->createRoom($request);
        if ($room) {
            return ApiResponse::success($room->load('type'), 'Room created successfully', 201);
        } else {
            return ApiResponse::error('Room creation failed', 400);
        }
    }

    public function update(RoomUpdateRequest $request, $id)
    {
        $data = $request->all();
        // Validate thủ công nếu muốn, hoặc chỉ rely vào RoomUpdateRequest để lấy data đã validate
        $room = $this->roomService->updateRoom($id, $data);
        if ($room) {
            return ApiResponse::success($room->load('type'), 'Room updated successfully');
        } else {
            return ApiResponse::error('Room update failed', 400);
        }
    }

    /**
     * Admin: Delete a room
     */
    public function destroy($id)
    {
        $deleted = $this->roomService->deleteRoom($id);
        if ($deleted) {
            return ApiResponse::success(null, 'Room deleted successfully');
        } else {
            return ApiResponse::error('Room deletion failed', 400);
        }
    }
}
