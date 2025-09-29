<?php

namespace App\Http\Requests;

use Carbon\Carbon;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserStoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'regex:/^[a-zA-ZÀ-ỹ\s]+$/u'],
            'username' => ['required', 'regex:/^[a-zA-Z0-9_]+$/', 'unique:user,username'],
            'email' => ['required', 'email', 'unique:user,email'],
            'role' => ['required', Rule::in(['admin', 'user'])],
            'phone' => ['nullable', 'regex:/^[0-9]+$/'],
            'date_of_birth' => [
                'required',
                'date',
                function ($attr, $value, $fail) {
                    if (Carbon::parse($value)->age < 18) {
                        $fail('Date Of Birth must be greater than 18');
                    }
                }
            ],
            'department_id' => ['required', 'exists:department,id'],
            'position_id' => ['required', 'exists:position,id'],
            'address' => ['nullable', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'full_name.required' => 'Please fill all required fields',
            'full_name.regex' => 'Full name should not have the special character',
            'username.required' => 'Please fill all required fields',
            'username.regex' => 'Username should not have space between the characters or special characters',
            'username.unique' => 'Username already exists',
            'email.required' => 'Please fill all required fields',
            'email.email' => 'Email should follow the format example@gmail.com',
            'email.unique' => 'Email already exists',
            'date_of_birth'=> 'Please fill required fields',
            'role.required' => 'Please full all required fields',
            'role.in' => 'Role must be admin or user',
            'department_id.required' => 'Please fill all required fields',
            'department_id.exists' => 'Department not found',
            'position_id.required' => 'Please fill all required fields',
            'position_id.exists' => 'Position not found'
        ];
    }
}
