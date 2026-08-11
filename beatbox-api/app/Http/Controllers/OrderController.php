<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\TicketCategory;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = Order::with('items.category.event')->where('user_id', $request->user()->id)->orderBy('created_at', 'desc')->get();
        return response()->json($orders);
    }

    public function show($code, Request $request)
    {
        $order = Order::with(['items.category.event', 'payment', 'tickets'])->where('order_code', $code)->where('user_id', $request->user()->id)->firstOrFail();
        return response()->json($order);
    }

    public function store(Request $request)
    {
        $request->validate([
            'items' => 'required|array',
            'items.*.ticket_category_id' => 'required|exists:ticket_categories,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        DB::beginTransaction();

        try {
            $totalAmount = 0;
            $orderCode = 'ORD-' . strtoupper(Str::random(8));

            $order = Order::create([
                'user_id' => $request->user()->id,
                'order_code' => $orderCode,
                'total_amount' => 0,
                'status' => 'pending'
            ]);

            foreach ($request->items as $item) {
                $category = TicketCategory::findOrFail($item['ticket_category_id']);
                
                if ($category->quota - $category->sold < $item['quantity']) {
                    throw new \Exception("Kouta tiket {$category->name} tidak cukup.");
                }

                $subtotal = $category->price * $item['quantity'];
                $totalAmount += $subtotal;

                OrderItem::create([
                    'order_id' => $order->id,
                    'ticket_category_id' => $category->id,
                    'quantity' => $item['quantity'],
                    'subtotal' => $subtotal
                ]);
            }

            $order->update(['total_amount' => $totalAmount]);

            DB::commit();

            return response()->json($order, 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => $e->getMessage()], 400);
        }
    }

    public function destroy($id, Request $request)
    {
        $order = Order::where('id', $id)->where('user_id', $request->user()->id)->firstOrFail();
        
        if ($order->status !== 'pending') {
            return response()->json(['message' => 'Hanya pesanan pending yang dapat dibatalkan.'], 400);
        }

        $order->update(['status' => 'cancelled']);
        return response()->json(['message' => 'Pesanan dibatalkan.']);
    }
}
