<?php

namespace App\Repositories\Booking;

use App\Models\Booking;

interface BookingRepositoryInterface
{

    public function create(array $data);

    public function update($id, $attributes = []);

    public function delete($id);

    public function find($id);


}
