<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Ticket;
use App\Models\Order;

class TicketController extends Controller
{
    public function index(Request $request)
    {
        $tickets = Ticket::whereHas('order', function($q) use ($request) {
            $q->where('user_id', $request->user()->id);
        })->with('order.items.category.event')->get();

        return response()->json($tickets);
    }

    public function show($code, Request $request)
    {
        $ticket = Ticket::where('ticket_code', $code)
            ->whereHas('order', function($q) use ($request) {
                $q->where('user_id', $request->user()->id);
            })->with('order.items.category.event')->firstOrFail();

        return response()->json($ticket);
    }
}
