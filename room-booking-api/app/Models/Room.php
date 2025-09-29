<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Room extends Model
{
    use HasFactory;

    protected $table = 'room';

    protected $primaryKey = 'id';

    public $incrementing = true;

    protected $keyType = 'int';

    protected $fillable = [
        'room_name',
        'capacity',
        'type_id',
        'location',
        'status',
    ];

    protected $casts = [
        'capacity' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function type()
    {
        return $this->belongsTo(RoomType::class, 'type_id');
    }
    public function schedules()
    {
        return $this->hasMany(RoomSchedule::class);
    }

    public function equipments()
    {
        return $this->hasMany(RoomEquipment::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
