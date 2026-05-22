import React from 'react'

export default function Name({name,istrue}) {

     const year=2026
   const list=[1,2,3,4,5]
  return (
    <div>Name will be {istrue && name  } {year} </div>
  )
}
