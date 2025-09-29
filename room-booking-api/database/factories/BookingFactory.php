<?php

namespace Database\Factories;

use App\Models\Booking;
use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Booking>
 */
class BookingFactory extends Factory
{
    protected $model = Booking::class;
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // 7 days
        $startDateTime = $this->faker->dateTimeBetween('now', '+7 days');
        // Time: 30 to 120 minutes
        $endDateTime = (clone $startDateTime)->modify('+' . $this->faker->numberBetween(30, 120) . ' minutes');

        return [
            'user_id' => User::factory(),
            'room_id' => Room::factory(),
            'start_time' => $startDateTime,
            'end_time' => $endDateTime,
            'status' => $this->faker->randomElement(['pending', 'approved', 'rejected']),
        ];
    }
}
