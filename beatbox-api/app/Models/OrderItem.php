<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    protected $fillable = ['order_id', 'ticket_category_id', 'quantity', 'subtotal'];

    public function order() { return $this->belongsTo(Order::class); }
    public function category() { return $this->belongsTo(TicketCategory::class, 'ticket_category_id'); }
    //
}
