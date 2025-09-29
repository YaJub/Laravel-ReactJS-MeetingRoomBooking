<?php

namespace Database\Factories;

use App\Models\Department;
use App\Models\Position;
use App\Models\Profile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Profile>
 */
class ProfileFactory extends Factory
{
    protected $model = Profile::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(), // create user if don't have
            'full_name' => $this->faker->name(),
            'phone' => $this->faker->optional()->phoneNumber(),
            'date_of_birth' => $this->faker->optional()->date(),
            'department_id' => Department::factory(), // create department if don't have
            'position_id' => Position::factory(),     // create position if don't have
            'address' => $this->faker->optional()->address(),
            'avatar_url' => $this->faker->optional()->imageUrl(200, 200, 'people'),
        ];
    }
}
