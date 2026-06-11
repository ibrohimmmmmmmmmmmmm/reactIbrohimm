import { useAtom } from 'jotai'
import React from 'react'
import { countAtom, dataAtom, deleteItemDataAtom, doubleCountAtom } from '../../features/todoAtom'

export default function Home() {
  const [count,setCount] = useAtom(countAtom) ;
  const [doubleCount] = useAtom(doubleCountAtom) ;
  const [data,setData] = useAtom(dataAtom)
  const [deleteItem] = useAtom(deleteItemDataAtom)
  const handleDelete = (id)=>{
    
  }
  return (
    <div>
      <h1>{count}</h1>
      <h2>{doubleCount}</h2>
      <button onClick={() => setCount(count+1)} >click</button>
      {
        data.map((e) => {
          return <div>
            <h1>{e.name}</h1>
            <button onClick={() => handleDelete(e.id)} >delete</button>
          </div>
        })
      }
    </div>
  )
}
