<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Payment;
use App\Models\Order;
use App\Models\Ticket;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class PaymentController extends Controller
{
    public function initiate(Request $request)
    {
        $request->validate([
            'order_id' => 'required|exists:orders,id',
        ]);

        $order = Order::with('items.category')->where('user_id', $request->user()->id)->findOrFail($request->order_id);

        if ($order->status !== 'pending') {
            return response()->json(['message' => 'Pesanan sudah diproses sebelumnya.'], 400);
        }

        DB::beginTransaction();
        try {
            // Simulasi Payment Gateway: Langsung sukses
            $payment = Payment::create([
                'order_id' => $order->id,
                'amount' => $order->total_amount,
                'status' => 'success'
            ]);

            $order->update(['status' => 'verified']);

            // Generate Tickets and Update Quota
            foreach ($order->items as $item) {
                // Update quota
                $category = $item->category;
                $category->increment('sold', $item->quantity);

                // Create tickets
                for ($i = 0; $i < $item->quantity; $i++) {
                    Ticket::create([
                        'order_id' => $order->id,
                        'ticket_code' => 'TKT-' . strtoupper(Str::random(10)),
                        'qr_code' => 'QR-' . Str::random(20), // Simulasi QR
                        'status' => 'valid'
                    ]);
                }
            }
            DB::commit();

            return response()->json(['message' => 'Pembayaran berhasil, tiket telah diterbitkan.', 'payment' => $payment]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Gagal memproses pembayaran.'], 500);
        }
    }

    public function checkStatus($id)
    {
        $payment = Payment::findOrFail($id);
        return response()->json($payment);
    }
}
