<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Order;
use App\Models\Ticket;
use App\Models\Event;

class AdminController extends Controller
{
    public function getStats()
    {
        $totalUsers = User::where('role', 'customer')->count();
        $totalOrders = Order::count();
        $totalRevenue = Order::where('status', 'verified')->sum('total_amount');
        $ticketsSold = Ticket::where('status', 'valid')->count();

        return response()->json([
            'total_users' => $totalUsers,
            'total_orders' => $totalOrders,
            'total_revenue' => $totalRevenue,
            'tickets_sold' => $ticketsSold
        ]);
    }

    public function getUsers()
    {
        $users = User::paginate(10);
        return response()->json($users);
    }

    public function getOrders()
    {
        $orders = Order::with('user', 'items.category.event')->orderBy('created_at', 'desc')->paginate(10);
        return response()->json($orders);
    }
}
