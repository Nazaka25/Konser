<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Artist;

class ArtistController extends Controller
{
    public function index(Request $request)
    {
        $artists = Artist::paginate(10);
        return response()->json($artists);
    }

    public function show($slug)
    {
        $artist = Artist::where('slug', $slug)->firstOrFail();
        return response()->json($artist);
    }
}
