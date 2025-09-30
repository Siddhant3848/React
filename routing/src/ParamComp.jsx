import React from 'react'
import { useParams } from 'react-router-dom'


//to load the id in this page we'll use useParams() hook 
const ParamComp = () => {
    const {id} = useParams();

  return (
    <div>
        Params:{id}
    </div>
  )
}

export default ParamComp