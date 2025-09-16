import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const CreateTravel = () => {
  const navigate = useNavigate();
  const [tujuan, setTujuan] = useState("");
  const [kuota, setKuota] = useState("");
  const [tanggal, setTanggal] = useState("");
  const {token} = useContext(AuthContext)

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/api/admin/travel", {
        tujuan: tujuan,
        kuota: kuota,
        tanggal_keberangkatan: tanggal,
      },{
        headers: {
          Authorization : `Bearer ${token}`
        }
      });
      alert("Travel berhasil dibuat");
      navigate("/dashboard"); 
    } catch (error) {
      console.error("Gagal membuat travel:", error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Tambah Travel Baru
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tujuan
            </label>
            <input
              type="text"
              value={tujuan}
              onChange={(e) => setTujuan(e.target.value)}
              placeholder="Contoh: Surabaya - Jember"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Kuota
            </label>
            <input
              type="number"
              value={kuota}
              onChange={(e) => setKuota(e.target.value)}
              placeholder="Masukkan kuota"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tanggal Keberangkatan
            </label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Simpan Travel
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTravel;
