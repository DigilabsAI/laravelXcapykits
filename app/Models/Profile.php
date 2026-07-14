<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Profile extends Model
{

    protected $fillable = [
        'user_id',
        'fullname',
        'location',
        'mobile_number',
        'alternative_email',
        'avatar_url',
    ];

    protected $appends = ['avatar'];

    protected function avatar(): Attribute
    {
        return Attribute::make(
            get: fn() => $this->avatar_url
            ? Storage::url($this->avatar_url)
            : null,
        );
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }


}
