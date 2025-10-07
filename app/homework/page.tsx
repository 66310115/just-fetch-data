"use client"
import React, { useEffect, useState } from 'react'

type fetchdata = {
    message:string
    status:string
}

const page = () => {

    const [fetchapi,setfetch] = useState<fetchdata>()

    const fetchdata = async()  => {
        const res = await fetch("https://dog.ceo/api/breeds/image/random",{
            method:"GET"
        })

        const data = await res.json()

        setfetch(data)
    }
    
    useEffect(() => {
      fetchdata()
    }, [])
    
    console.log(fetchapi)
    
    return (
        <div className='flex justify-center items-center h-screen bg-gray-100'>
            <div className='bg-white rounded-lg shadow-lg p-6 flex flex-col items-center max-w-sm'>
                {fetchapi ? (
                    <>
                      <img src={fetchapi.message} alt="dog" className='rounded-md mb-6 w-full object-cover' />
                      <button
                        onClick={() => fetchdata()}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors"
                      >
                        Random Dog Image
                      </button>
                    </>
                ) : (
                    <p>Loading...</p>
                )}
            </div>
        </div>
    )
}

export default page
