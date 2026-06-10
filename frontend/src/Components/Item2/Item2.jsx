import React from 'react'
import './Item2.css'
import { Link } from 'react-router-dom'

const Item2 = (props) => {
  return (
    <div className='item2'>
     <Link to={`/${props.category}`}><img src={props.image} alt="" /></Link> 
    </div>
  )
}

export default Item2
