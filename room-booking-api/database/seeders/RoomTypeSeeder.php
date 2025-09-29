<?php

namespace Database\Seeders;

use App\Models\RoomType;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RoomTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $types = [
            'Meeting',
            'Single',
            'Double',
            'Suite',
            'Deluxe',
            'Conference',
            'Family',
        ];

        foreach ($types as $type) {
            RoomType::firstOrCreate(['type_name' => $type]);
        }
    }
}
