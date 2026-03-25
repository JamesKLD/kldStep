<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use App\Models\Project;

class LedgerEntry extends Model
{
    use HasFactory;

    protected $table = 'ledger_entries';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'project_id',
        'type',
        'amount',
        'budget_breakdown',
        'description',
        'category',
        'ledger_proof',
        'approval_status',
        'note',
        'approved_by',
        'created_by',
        'updated_by',
        'approved_at',
        'rejected_at',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'approved_at' => 'datetime',
        'rejected_at' => 'datetime',
    ];

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'project_id', 'id');
    }
}

// app/Models/LedgerEntry.php

// namespace App\Models;

// use Illuminate\Database\Eloquent\Model;

// class LedgerEntry extends Model
// {
//     protected $table = 'ledger_entries';
//     protected $primaryKey = 'id';
//     public $incrementing = false;
//     protected $keyType = 'string';
    
//     protected $fillable = [
//         'id',
//         'project_id',
//         'type',
//         'amount',
//         'budget_breakdown',
//         'description',
//         'ledger_proof',
//         'approval_status',
//         'note',
//         'approved_by',
//         'created_by',
//         'updated_by',
//         'approved_at',
//         'rejected_at',
//         'created_at',
//         'updated_at',
//     ];
    
//     protected $casts = [
//         'amount' => 'decimal:2',
//         'budget_breakdown' => 'array',
//         'approved_at' => 'datetime',
//         'rejected_at' => 'datetime',
//         'created_at' => 'datetime',
//         'updated_at' => 'datetime',
//     ];
    
//     public function project()
//     {
//         return $this->belongsTo(Project::class, 'project_id');
//     }
// }