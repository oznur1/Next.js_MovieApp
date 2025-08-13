import Link from 'next/link'
import React from 'react'

const Menuİtem = ({mn}) => {
  return (
   <Link href={mn.url}>{mn.name}</Link>
  )
}

export default Menuİtem
