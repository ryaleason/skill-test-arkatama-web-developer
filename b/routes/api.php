<?php

use App\Http\Controllers\PenumpangController;
use App\Http\Controllers\TravelController;
use App\Http\Controllers\UserControler;
use App\Models\Penumpang;
use App\Models\Travel;
use Illuminate\Http\Request;
use Illuminate\Routing\Router;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});



Route::prefix('auth')->group(function(){
    Route::post('/login',[UserControler::class,'login']);
    Route::post('/register',[UserControler::class,'register']);
});

Route::prefix('penumpang')->group(function(){
    Route::get('/travel',[TravelController::class,'index']);
    Route::post('/travel',[PenumpangController::class,'create']);
});

Route::prefix('admin')->middleware('isAuth')->group(function(){
    Route::get('/penumpang',[PenumpangController::class,'index']);
    Route::get('/penumpang{id}',[PenumpangController::class,'update']);
    Route::get('/penumpang{id}',[PenumpangController::class,'delete']);
    Route::get('/penumpang{id}',[PenumpangController::class,'show']);


    Route::get('/travel',[TravelController::class,'index']);
    Route::post('/travel',[TravelController::class,'create']);
    Route::put('/travel/update/{id}',[TravelController::class,'update']);
    Route::delete('/travel/delete/{id}',[TravelController::class,'delete']);
    Route::get('/travel/{id}',[TravelController::class,'show']);
});