<?php

namespace App\Http\Controllers;

use App\Models\Penumpang;
use App\Models\Travel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PenumpangController extends Controller
{
    public function index()
    {
        $penumpang = Penumpang::with('travel')->get();
        return response()->json($penumpang);
    }

    public function create(Request $request)
    {


        $request->validate([
            'id_travel' => 'required',
            'nama' => 'required',
            'jenis_kelamin' => 'required',
            'kota' => 'required',
            'usia' => 'required',
        ]);

        $tahunLahir = date('Y') - $request->usia;



        $travel = Travel::find($request->id_travel);
        if ($travel->kuota <= 0) {
            return response()->json([
                'message' => 'Kuota travel sudah habis'
            ], 400);
        }

        $tahunBulan = date('ym');
        $idTravel = str_pad($request->id_travel, 4, '0', STR_PAD_LEFT);
        $last = Penumpang::where('id_travel', $request->id_travel)
            ->orderBy('id', 'desc')
            ->first();
        $nomorUrut = $last ? intval(substr($last->kode_booking, -4)) + 1 : 1;
        $nomorUrut = str_pad($nomorUrut, 4, '0', STR_PAD_LEFT);
        $kodeBooking = $tahunBulan . $idTravel . $nomorUrut;


        $penumpang = Penumpang::create([
            'id_travel' => $request->id_travel,
            'kode_booking' => $kodeBooking,
            'nama' => strtoupper($request->nama) ,
            'jenis_kelamin' => $request->jenis_kelamin,
            'kota' => strtoupper($request->kota),
            'usia' => $request->usia,
            'tahun_lahir' => $tahunLahir,
            'created_at' => now(),
        ]);
        $travel->decrement('kuota', 1);





        return response()->json([
            'message' => 'Berhasil Membuat Data',
            'user' => $penumpang
        ]);
    }

    public function update(Request $request, $id)
    {
        $penumpang = Penumpang::find($id);

        if (!$penumpang) {
            return response()->json([
                'message' => 'Data penumpang tidak ditemukan'
            ], 404);
        }

        $request->validate([
            'nama' => 'sometimes|required',
            'jenis_kelamin' => 'sometimes|required',
            'kota' => 'sometimes|required',
            'usia' => 'sometimes|required|integer|min:1',
        ]);

        if ($request->has('usia')) {
            $request['tahun_lahir'] = date('Y') - $request->usia;
        }

        $penumpang->update($request->only([
            'nama',
            'jenis_kelamin',
            'kota',
            'usia',
            'tahun_lahir',
        ]));

        return response()->json([
            'message' => 'Berhasil Update Data',
            'user' => $penumpang
        ]);
    }

    public function show($id)
    {
        $penumpang = Penumpang::with('travel')->find($id);

        if (!$penumpang) {
            return response()->json([
                'message' => 'Data penumpang tidak ditemukan'
            ], 404);
        }

        return response()->json($penumpang);
    }

    public function delete($id)
    {
        $penumpang = Penumpang::find($id);

        if (!$penumpang) {
            return response()->json([
                'message' => 'Data penumpang tidak ditemukan'
            ], 404);
        }

        $penumpang->delete();

        return response()->json([
            'message' => 'Berhasil menghapus penumpang ' . $penumpang->nama
        ]);
    }
}
