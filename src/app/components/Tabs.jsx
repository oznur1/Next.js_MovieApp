"use client"
import React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

const Tabs = () => {
    const searchParams=useSearchParams()
    const genre=searchParams.get("genre")

  const tabs = [
    { name: "En Popüler", 
     url: "populer"
    },

    { name: "En Son", 
    url: "latest" 
},

    { name: "Yakında Gelecekler",
     url: "upcoming" 
    
    },
  ]

  return (
  <div className='p-5 m-5 gap-7 bg-red-400 dark:bg-gray-900 flex items-center justify-center font-bold'>
    {tabs.map((tab, i) => (
      <Link
        key={i}
        href={`/?genre=${tab.url}`}
        className={`cursor-pointer hover:opacity-80 transition-opacity ${
          tab.url === genre ? "underline underline-offset-0 text-amber-600" : ""
        }`}
      >
        {tab.name}
      </Link>
    ))}
  </div>
  )
}

export default Tabs

