<?php

namespace Database\Factories;

use App\Models\Room;
use App\Models\RoomType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Room>
 */
class RoomFactory extends Factory
{

    protected $model = Room::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {

        return [
            'room_name' => $this->faker->unique()->word() . ' Room',
            'capacity' => $this->faker->numberBetween(1,50),
            'type_id' => RoomType::inRandomOrder()->first()->id,
            'location' => $this->faker->city(),
            'status' => $this->faker->randomElement(['available', 'unavailable'])
        ];
    }
}
