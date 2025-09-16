import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";

const Getuser = () => {
  const [data, setData] = useState([]);
  const { token } = useContext(AuthContext); 

  const handleFetch = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/admin/penumpang", {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      });
      setData(response.data);
    } catch (error) {
      
    }
  };

  useEffect(() => {
    handleFetch();
  }, []);

  return (
 <div className='w-full flex'>
    <Sidebar/>
    <div className="w-70% ml-[20%]   p-6">
      <div className="bg-white  rounded-xl p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 ">
          Data Penumpang
        </h1>

        <div className="overflow-x-auto w-full">
          <table className="w-full border-collapse border border-gray-200 text-sm text-left">
            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="p-3 border">#</th>
                <th className="p-3 border">Kode Booking</th>
                <th className="p-3 border">Nama</th>
                <th className="p-3 border">Jenis Kelamin</th>
                <th className="p-3 border">Kota</th>
                <th className="p-3 border">Usia</th>
                <th className="p-3 border">Tahun Lahir</th>
                <th className="p-3 border">Tanggal Pesan</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((item, index) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50 transition duration-200"
                  >
                    <td className="p-3 border">{index + 1}</td>
                    <td className="p-3 border font-semibold text-blue-600">
                      {item.kode_booking}
                    </td>
                    <td className="p-3 border">{item.nama}</td>
                    <td className="p-3 border">{item.jenis_kelamin}</td>
                    <td className="p-3 border">{item.kota}</td>
                    <td className="p-3 border">{item.usia}</td>
                    <td className="p-3 border">{item.tahun_lahir}</td>
                    <td className="p-3 border">
                      {new Date(item.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center text-gray-500 py-6 border"
                  >
                    Tidak ada data penumpang
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
 </div>

  );
};

export default Getuser;
