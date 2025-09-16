<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class UserControler extends Controller
{
    public function login(Request $request){

        try {
            //code...
        } catch (\Throwable $th) {
            //throw $th;
        }
        $request->validate([
            'email' => 'required',
            'password' => 'required'
        ]);

        if (!Auth::guard('web')->attempt($request->only('email','password'))) {
            return response()->json([
                'message' => 'Username / Password salah'
            ],403);
        }


    

        $user = Auth::user();
        $token = $user->createToken('api_token')->plainTextToken;

         return response()->json([
               'user' => $user,
               'token' => $token
            ],200); 
    }

  public function register(Request $request){

         $request->validate([
            'email' => 'required',
            'password' => 'required'
            ,'username' => 'required'
        ]);

        $user = User::where('email',$request->email)->first();

        if ($user) {
             return response()->json([
               'message' => 'Email Sudah Terdaftar'
            ],403); 
        }

        User::create([
             'email' => $request->email,
            'password' => Hash::make($request->password),
            'username' => $request->username
        ]);
        
         return response()->json([
            'message' => 'Berhasil Membuat Data Admin'
        ], 400);
    }

}
