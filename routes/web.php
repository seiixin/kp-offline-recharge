<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public routes
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    if (auth()->check()) {
        return redirect()->route('dashboard');
    }

    return redirect()->route('login');
})->name('home');

/*
|--------------------------------------------------------------------------
| Optional: old Laravel welcome page (still accessible)
|--------------------------------------------------------------------------
*/

Route::get('/welcome', function () {
    return Inertia::render('Welcome', [
        'canLogin'       => Route::has('login'),
        'canRegister'    => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion'     => PHP_VERSION,
    ]);
})->name('welcome');

/*
|--------------------------------------------------------------------------
| Authenticated routes (Breeze base)
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified'])->group(function () {
    // Sleek main dashboard
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard', [
            'stats' => [
                'todayCoins'   => 0,
                'todayPayouts' => 0,
                'agentsOnline' => 0,
                'flags'        => 0,
            ],
        ]);
    })->name('dashboard');

    /*
    |--------------------------------------------------------------------------
    | Agent module (offline recharge agent)
    |--------------------------------------------------------------------------
    */

    Route::prefix('agent')->name('agent.')->group(function () {
        Route::get('/dashboard', function () {
            return Inertia::render('Agent/Dashboard');
        })->name('dashboard');

        Route::get('/recharges', function () {
            return Inertia::render('Agent/Recharges');
        })->name('recharges');

        Route::get('/withdrawals', function () {
            return Inertia::render('Agent/Withdrawals');
        })->name('withdrawals');

        Route::get('/wallet', function () {
            return Inertia::render('Agent/Wallet');
        })->name('wallet');

        Route::get('/commissions', function () {
            return Inertia::render('Agent/Commissions');
        })->name('commissions');
    });

    /*
    |--------------------------------------------------------------------------
    | Admin module (manage agents / top-ups / audit)
    |--------------------------------------------------------------------------
    */

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/overview', function () {
            return Inertia::render('Admin/Overview');
        })->name('overview');

        Route::get('/agents', function () {
            return Inertia::render('Admin/Agents');
        })->name('agents');

        Route::get('/topups', function () {
            return Inertia::render('Admin/Topups');
        })->name('topups');

        Route::get('/audit', function () {
            return Inertia::render('Admin/Audit');
        })->name('audit');
    });
});

/*
|--------------------------------------------------------------------------
| Breeze profile routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
