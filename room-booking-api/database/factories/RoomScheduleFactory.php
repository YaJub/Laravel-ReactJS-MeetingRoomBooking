<?php

namespace Database\Factories;

use App\Models\Room;
use App\Models\RoomSchedule;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\RoomSchedule>
 */
class RoomScheduleFactory extends Factory
{
    protected $model = RoomSchedule::class;
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Day of week
        $daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

        // Random open - close time
        $openTime = $this->faker->dateTimeBetween('H:i', '17:00'); // open time from 00:00 to 18:00
        $closeTime = (clone $openTime)->modify('+' . $this->faker->numberBetween(15, 45) . ' minutes');
        return [
            'room_id' => Room::factory(),
            'day_of_week' => $this->faker->randomElement($daysOfWeek),
            'open_time' => $openTime->format('H:i'),
            'close_time' => $closeTime->format('H:i'),
        ];
    }
}
