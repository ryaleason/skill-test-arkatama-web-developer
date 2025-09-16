<?php

namespace App\Http\Controllers;

use App\Models\Travel;
use Illuminate\Http\Request;

class TravelController extends Controller
{
    public function index(){
        $travel = Travel::all();
        return response()->json($travel,200);
    }

    public function create(Request $request){

        $request->validate([
            'tujuan' => 'required',
            'kuota' => 'required',
            'tanggal_keberangkatan' => 'required',
        ]);

        Travel::create([
            'tujuan' => $request->tujuan,
            'kuota' => $request->kuota,
            'tanggal_keberangkatan' => $request->tanggal_keberangkatan,
        ]);
        return response()->json([
            'message' => 'Berhasil Membuat Travel'
        ]);
    }

    public function show($id){
        $travel = Travel::find($id);
        return response()->json($travel,200);
    }

    public function update(Request $request, $id)
{
    $travel = Travel::find($id);

    if (!$travel) {
        return response()->json([
            'message' => 'Data travel tidak ditemukan'
        ], 404);
    }

    $request->validate([
        'kuota' => 'sometimes|required|integer|min:0',
        'tanggal_keberangkatan' => 'sometimes|required|date',
    ]);

    $travel->update($request->only([
        'kuota',
        'tanggal_keberangkatan'
    ]));

    return response()->json([
        'message' => 'Berhasil Update Travel',
        'travel' => $travel
    ]);
}


    public function delete($id){
        $travel = Travel::find($id);
        $travel->delete();
         return response()->json([
            'message' => 'Berhasil Keberangkatan Travel'
        ]);
    }
}
