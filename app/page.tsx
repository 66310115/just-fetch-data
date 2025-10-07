"use client"
import React, { useEffect, useState } from 'react'

type fetchtype = {
  period: string
  rate: string
}

const Home = () => {
  const [data, setData] = useState<fetchtype[]>([]);

  const fetchdata = async () => {
    const res = await fetch("https://apigw1.bot.or.th/bot/public/Stat-ReferenceRate/v2/DAILY_REF_RATE/?start_period=2024-10-01&end_period=2024-10-20", {
      method: "GET",
      headers: {
        "X-IBM-Client-Id": "6b0944d6-fbfc-4435-9e87-6624e8ebdc59"
      }
    })

    const datafetch = await res.json()

    setData(datafetch.result.data.data_detail)
  }

  useEffect(() => {
    fetchdata()
  }, [])

  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100 p-5'>
      <div className='w-full max-w-3xl p-6 bg-amber-300 rounded-2xl shadow-lg'>
        <h1 className='text-3xl font-bold mb-6 text-center'>Exchange Rate</h1>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {data && data.map((value, index) => (
            <div 
              key={index} 
              className='bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow duration-300'
            >
              <h2 className='text-lg font-semibold mb-2 text-gray-700'>
                วันที่: <span className='font-normal'>{value.period}</span>
              </h2>
              <p className='text-gray-600'>
                อัตราแลกเปลี่ยน: <span className='font-semibold text-green-600'>{value.rate}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
