<?php

namespace App\Http\Response;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\JsonResponse;

class ApiResponse
{
    public static function success(
        mixed $data = null, 
        string $message = 'Success', 
        int $status = 200, 
        array $meta = []
    ): JsonResponse {
        $response = [
            'success' => true,
            'message' => $message,
            'data'    => $data,
        ];

        if (!empty($meta)) {
            $response['meta'] = (object) $meta;
        }

        return response()->json($response, $status);
    }

    public static function error(
        string $message = 'Error', 
        int $status = 400, 
        mixed $errors = null, 
        array $meta = []
    ): JsonResponse {
        $response = [
            'success' => false,
            'message' => $message,
            'errors'  => $errors === null ? (object)[] : $errors,
        ];

        if (!empty($meta)) {
            $response['meta'] = (object) $meta;
        }

        return response()->json($response, $status);
    }

    public static function paginated(
        LengthAwarePaginator $paginator, 
        mixed $data, 
        string $message = 'Success', 
        int $status = 200
    ): JsonResponse {
        $meta = [
            'totalPage'    => $paginator->lastPage(),
            'currentPage'  => $paginator->currentPage(),
            'size'         => $paginator->perPage(),
            'totalElement' => $paginator->total(),
            'empty'        => $paginator->isEmpty(),
        ];

        return self::success($data, $message, $status, $meta);
    }
}
