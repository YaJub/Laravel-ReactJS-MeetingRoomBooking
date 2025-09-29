<?php

namespace App\Services;

use App\Repositories\Position\PositionRepositoryInterface;

class PositionService
{
    protected $positionRepo;

    public function __construct(PositionRepositoryInterface $positionRepo)
    {
        $this->positionRepo = $positionRepo;
    }

    public function getAllPositions()
    {
        return $this->positionRepo->getAll();
    }
}
