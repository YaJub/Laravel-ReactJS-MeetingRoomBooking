<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RoomSchedule extends Model
{
    use HasFactory;

    protected $table = 'room_schedule';

    protected $primaryKey = 'id';


    public $incrementing = true;

    protected $keyType = 'int';

    protected $fillable = [
        'room_id',
        'day_of_week',
        'open_time',
        'close_time'
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function room()
    {
        return $this->belongsTo(Room::class);
    }
}
