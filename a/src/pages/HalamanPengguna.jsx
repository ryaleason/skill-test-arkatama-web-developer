import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const HalamanPengguna = () => {
    const [data, setData] = useState([]);
    const navigate = useNavigate()
    const handle = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/penumpang/travel');
            setData(response.data);
        } catch (error) {
            console.error("Gagal Mengambil Data");
        }
    }

   

    useEffect(() => {
        handle();
    }, [])

    return (
        <div className='w-[90%] bg-white mx-auto'>
            <Navbar/>
            <div className='w-70% ml-auto'>
                <h1>Travel Saat Ini</h1>
            </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {data.map((item, index) => (
                <div key={index} className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">
                        {item.tujuan}
                    </h2>
                    <div className="space-y-2">
                        <p className="text-gray-600">
                            <span className="font-semibold">Kuota:</span> {item.kuota}
                        </p>
                        <p className="text-gray-600">
                            <span className="font-semibold">Tanggal Keberangkatan:</span> {item.tanggal_keberangkatan}
                        </p>
                    </div>
                    <button onClick={()=>navigate('/pesanan')} className='bg-blue-500 px-2 rounded text-white mt-5 py-1 '>Pesan Sekarang</button>
                </div>

               

            ))}
        </div>
        </div>

    )
}

export default HalamanPengguna
