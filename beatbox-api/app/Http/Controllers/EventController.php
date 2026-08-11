<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Event;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $query = Event::with('artist');

        if ($request->has('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        $events = $query->paginate(10);
        return response()->json($events);
    }

    public function show($slug)
    {
        $event = Event::with('artist')->where('slug', $slug)->firstOrFail();
        return response()->json($event);
    }

    public function ticketCategories($id)
    {
        if (is_numeric($id)) {
            $event = Event::with('categories')->findOrFail($id);
        } else {
            $event = Event::with('categories')->where('slug', $id)->firstOrFail();
        }
        return response()->json($event->categories);
    }
}
