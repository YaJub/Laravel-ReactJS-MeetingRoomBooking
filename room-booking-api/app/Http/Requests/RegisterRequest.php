<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class RegisterRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'username'     => 'required|string|max:100',
            'email'    => 'required|email:rfc,dns|unique:user,email',
            'password' => 'required|min:6|confirmed',
            'password_confirmation' => 'required|min:6',
            'role'     => 'nullable|in:admin,user',
        ];
    }
}
