<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    protected $fillable = ['name', 'slug', 'artist_id', 'description', 'venue', 'date', 'time', 'status'];

    public function artist() { return $this->belongsTo(Artist::class); }
    public function categories() { return $this->hasMany(TicketCategory::class); }
    //
}
