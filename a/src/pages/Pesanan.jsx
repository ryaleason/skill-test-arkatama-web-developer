import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Pesanan = () => {
  const [penumpang, setPenumpang] = useState(""); 
  const [jenisKelamin, setJenisKelamin] = useState(""); 
  const [idTravel, setIdTravel] = useState("");
  const [travelList, setTravelList] = useState([]);

  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchTravel = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/penumpang/travel");
      setTravelList(response.data);
    } catch (error) {
      console.error(" Gagal mengambil data travel:", error);
    }
  };

  useEffect(() => {
    fetchTravel();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const parts = penumpang.trim().split(" ");
    if (parts.length < 3) {
      alert("Nama Usia Kota (contoh: Arkatama 25 Malang)");
      return;
    }

    const nama = parts[0];
    const usia = parts[1];
    const kota = parts.slice(2).join(" ");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/penumpang/travel",
        {
          id_travel: idTravel,
          nama,
          usia,
          kota,
          jenis_kelamin: jenisKelamin,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);
      navigate("/dashboard");
    } catch (error) {
      console.error(" Gagal membuat pesanan:", error);
      alert("Gagal membuat pesanan");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Form Pesanan Travel
        </h2>

        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Penumpang (Format: Nama Usia Kota)
          </label>
          <input
            type="text"
            value={penumpang}
            onChange={(e) => setPenumpang(e.target.value)}
            placeholder="Arkatama 25 Malang"
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Jenis Kelamin
          </label>
          <select
            value={jenisKelamin}
            onChange={(e) => setJenisKelamin(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">-- Pilih --</option>
            <option value="Laki Laki">Laki Laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block mb-1 font-medium text-gray-700">Pilih Travel</label>
          <select
            value={idTravel}
            onChange={(e) => setIdTravel(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">-- Pilih Travel --</option>
            {travelList.map((item) => (
              <option key={item.id} value={item.id}>
                {item.tujuan} - {item.tanggal_keberangkatan} (Kuota: {item.kuota})
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-semibold rounded-lg py-2 hover:bg-blue-600"
        >
          Pesan Sekarang
        </button>
      </form>
    </div>
  );
};

export default Pesanan;
