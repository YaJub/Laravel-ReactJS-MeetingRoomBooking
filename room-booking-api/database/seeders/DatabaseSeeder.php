<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Department;
use App\Models\Position;
use App\Models\Profile;
use App\Models\Room;
use App\Models\RoomEquipment;
use App\Models\RoomSchedule;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(RoomTypeSeeder::class);

        // Create Department and profile
        $departments = Department::factory()->count(3)->create();
        $positions   = Position::factory()->count(5)->create();

        // create user and profile
        User::factory(10)->create()->each(function ($user) use ($departments, $positions) {
            Profile::factory()->create([
                'user_id' => $user->id,
                'department_id' => $departments->random()->id,
                'position_id'   => $positions->random()->id,
            ]);
        });

        // create room
        $rooms = Room::factory()->count(5)->create();

        // room and equipment
        $rooms->each(function ($room) {
            RoomSchedule::factory()->count(3)->create([
                'room_id' => $room->id,
            ]);

            RoomEquipment::factory()->count(4)->create([
                'room_id' => $room->id,
            ]);
        });

        // create booking
        Booking::factory()->count(20)->create();
    }
}
