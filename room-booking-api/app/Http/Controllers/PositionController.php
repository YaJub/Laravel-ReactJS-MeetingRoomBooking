<?php

namespace App\Http\Controllers;

use App\Http\Response\ApiResponse;
use App\Services\PositionService;
use Illuminate\Http\Request;

class PositionController extends Controller
{
    protected $positionService;

    public function __construct(PositionService $positionService)
    {
        $this->positionService = $positionService;
    }

    public function index()
    {
        $positions = $this->positionService->getAllPositions();
        return ApiResponse::success($positions, 'Position list retrieved successfully');
    }
}
