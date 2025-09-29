<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use App\Http\Response\ApiResponse;

class RoomStoreRequest extends FormRequest
{
    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(
            ApiResponse::error(
                'Validation failed',
                422,
                $validator->errors()
            )
        );
    }
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'room_name' => 'required|unique:room,room_name|string|max:255 ',
            'capacity' => 'required|integer|min:1',
            'type_id' => 'required|exists:room_type,id',
            'location' => 'nullable|string|max:255',
            'status' => 'required|in:available,unavailable',
        ];
    }
}


