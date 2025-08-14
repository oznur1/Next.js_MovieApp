
"use client"
import React from 'react'
import Movies from './components/Movies'

const Page = async ({ searchParams }) => {
  const genre = searchParams?.genre

  const res = await fetch(
    `https://api.themoviedb.org/3/${genre ? `movie/${genre}` : "trending/all/day"}?api_key=b37c04e6a0f68c76efea44c1f4c273&language=en-US&page=1`,
    { next: { revalidate: 10000 } }
  )

  const data = await res.json()

  return (
    <div>
      {data?.results?.map((dt, i) => (
        <Movies key={i} dt={dt} />
      ))}
    </div>
  )
}

export default Page 


