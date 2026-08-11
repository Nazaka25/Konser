<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Artist;
use App\Models\Event;
use App\Models\TicketCategory;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Users
        User::create([
            'name' => 'Admin Beatbox',
            'email' => 'admin@beatbox.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
        ]);
        User::create([
            'name' => 'John Doe',
            'email' => 'customer@beatbox.com',
            'password' => bcrypt('password'),
            'role' => 'customer',
        ]);

        // Artists
        $tulus = Artist::create([
            'name' => 'Tulus',
            'slug' => 'tulus',
            'description' => 'Penyanyi Pria Indonesia',
        ]);
        $raisa = Artist::create([
            'name' => 'Raisa',
            'slug' => 'raisa',
            'description' => 'Penyanyi Wanita Indonesia',
        ]);

        // Events
        $event1 = Event::create([
            'name' => 'Tur Manusia Tulus 2026',
            'slug' => 'tur-manusia-tulus-2026',
            'artist_id' => $tulus->id,
            'description' => 'Konser besar tur manusia dari Tulus.',
            'venue' => 'Stadion Utama Gelora Bung Karno',
            'date' => '2026-11-20',
            'time' => '19:00:00',
            'status' => 'upcoming',
        ]);
        
        $event2 = Event::create([
            'name' => 'Raisa Live In Jakarta',
            'slug' => 'raisa-live-in-jakarta',
            'artist_id' => $raisa->id,
            'description' => 'Konser tunggal Raisa di Jakarta.',
            'venue' => 'JCC Senayan',
            'date' => '2026-12-05',
            'time' => '20:00:00',
            'status' => 'upcoming',
        ]);

        // Ticket Categories
        TicketCategory::create(['event_id' => $event1->id, 'name' => 'Festival', 'price' => 500000, 'quota' => 1000]);
        TicketCategory::create(['event_id' => $event1->id, 'name' => 'VIP', 'price' => 1500000, 'quota' => 200]);
        TicketCategory::create(['event_id' => $event2->id, 'name' => 'Silver', 'price' => 600000, 'quota' => 500]);
        TicketCategory::create(['event_id' => $event2->id, 'name' => 'Gold', 'price' => 1200000, 'quota' => 150]);
    }
}
