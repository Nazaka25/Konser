<?php
$modelsPath = __DIR__ . '/app/Models';

$models = [
    'User' => "    protected \$fillable = ['name', 'email', 'password', 'role'];\n\n    protected \$hidden = ['password', 'remember_token'];",
    'Artist' => "    protected \$fillable = ['name', 'slug', 'image', 'description'];",
    'Event' => "    protected \$fillable = ['name', 'slug', 'artist_id', 'description', 'venue', 'date', 'time', 'status'];\n\n    public function artist() { return \$this->belongsTo(Artist::class); }\n    public function categories() { return \$this->hasMany(TicketCategory::class); }",
    'TicketCategory' => "    protected \$fillable = ['event_id', 'name', 'price', 'quota', 'sold'];\n\n    public function event() { return \$this->belongsTo(Event::class); }",
    'Order' => "    protected \$fillable = ['user_id', 'order_code', 'total_amount', 'status'];\n\n    public function items() { return \$this->hasMany(OrderItem::class); }\n    public function payment() { return \$this->hasOne(Payment::class); }\n    public function user() { return \$this->belongsTo(User::class); }\n    public function tickets() { return \$this->hasMany(Ticket::class); }",
    'OrderItem' => "    protected \$fillable = ['order_id', 'ticket_category_id', 'quantity', 'subtotal'];\n\n    public function order() { return \$this->belongsTo(Order::class); }\n    public function category() { return \$this->belongsTo(TicketCategory::class, 'ticket_category_id'); }",
    'Payment' => "    protected \$fillable = ['order_id', 'amount', 'status'];\n\n    public function order() { return \$this->belongsTo(Order::class); }",
    'Ticket' => "    protected \$fillable = ['order_id', 'ticket_code', 'qr_code', 'status'];\n\n    public function order() { return \$this->belongsTo(Order::class); }"
];

foreach ($models as $name => $content) {
    $file = $modelsPath . '/' . $name . '.php';
    if (file_exists($file)) {
        $code = file_get_contents($file);
        
        if ($name === 'User') {
            $code = preg_replace("/protected \\\$fillable = \[.*?\];/s", $content, $code);
        } else {
            // For other models, they are empty class
            $classString = "class $name extends Model\n{";
            if (strpos($code, "use Illuminate\Database\Eloquent\Factories\HasFactory;") !== false) {
                 $classString = "class $name extends Model\n{\n    use HasFactory;";
            }
            $newClassString = $classString . "\n" . $content;
            $code = str_replace($classString, $newClassString, $code);
        }
        
        file_put_contents($file, $code);
        echo "Updated $name\n";
    }
}
