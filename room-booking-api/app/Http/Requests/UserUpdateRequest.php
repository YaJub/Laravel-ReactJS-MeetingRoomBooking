<?php

namespace App\Http\Requests;

use Carbon\Carbon;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'regex:/^[a-zA-ZÀ-ỹ\s]+$/u'],
            'email' => ['required', 'email', Rule::unique('user', 'email')->ignore($this->route('id'))],
            'role' => ['required', Rule::in(['admin', 'user'])],
            'phone' => ['nullable', 'regex:/^[0-9]+$/'],
            'date_of_birth' => [
                'nullable',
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
            'email.required' => 'Please fill all required fields',
            'email.email' => 'Email should follow the format example@gmail.com',
            'role.required' => 'Please full all required fields',
            'role.in' => 'Role must be admin or user',
            'date_of_birth' => 'Please fill required fields',
            'department_id.required' => 'Please fill all required fields',
            'department_id.exists' => 'Department not found',
            'position_id.required' => 'Please fill all required fields',
            'position_id.exists' => 'Position not found'
        ];
    }
}
