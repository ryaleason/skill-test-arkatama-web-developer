import React, { useContext, useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';


const HomeAdmin = () => {
    const [data, setData] = useState([]);
    const navigate = useNavigate()
    const {token} = useContext(AuthContext)
    const handle = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/penumpang/travel');
            setData(response.data);
        } catch (error) {
            console.error("Gagal Mengambil Data");
        }



    }

    const handleLogout = () => {
    logout();
    navigate('/login');
  };


    

    useEffect(() => {
        handle();
    }, [])
    return (
        <div className='w-full flex'>
            <Sidebar />
            <div className='w-70% ml-[20%]'>
                <h1 className='mt-10 text-black font-bold text-2xl'>Travel Saat Ini</h1>
                <button onClick={() => navigate('/travel/tambah')} className='bg-green-500 px-2 py-1 rounded text-white mt-10 ml-6'>Tambah Travel</button>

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
                            <div className='flex gap-3'>
                                <button
                                    onClick={() => navigate(`/edit/${item.id}`)}
                                    className='bg-blue-500 px-2 rounded text-white mt-5 py-1'
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className='bg-red-500 px-2 rounded text-white mt-5 py-1'
                                >
                                    Hapus
                                </button>
                            </div>


                        </div>



                    ))}
                </div>
            </div>

        </div>
    )
}

export default HomeAdmin
