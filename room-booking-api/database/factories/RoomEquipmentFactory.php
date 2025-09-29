<?php

namespace Database\Factories;

use App\Models\Room;
use App\Models\RoomEquipment;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\RoomEquipment>
 */
class RoomEquipmentFactory extends Factory
{
    protected $model = RoomEquipment::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $equipments = ['Projector', 'Whiteboard', 'Microphone', 'Speaker', 'TV Screen', 'Conference Phone'];

        return [
            'room_id' => Room::factory(),
            'equipment_name' => $this->faker->randomElement($equipments),
            'status' => $this->faker->randomElement(['available', 'broken', 'maintenance']),
        ];
    }
}
