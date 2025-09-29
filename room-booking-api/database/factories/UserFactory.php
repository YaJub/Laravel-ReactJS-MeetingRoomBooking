<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    protected $model = User::class;

    public function definition(): array
    {
        $username = $this->faker->userName();
        return [
            'username' => $username,
            'email' => $username . '@gmail.com',
            'password' => Hash::make('123456'), // default password
            'role' => $this->faker->randomElement(['admin', 'user']),
            'remember_token' => Str::random(10),
            'status'=> $this->faker->randomElement(['active', 'inactive']),
        ];
    }
}
