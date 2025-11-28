import React from 'react'
import { useNavigate } from 'react-router'

const Card = ({ item }) => {
  // console.log(item)
  // console.log(item.id)

  const navigate = useNavigate();

  const showD = () => {
    navigate(`/product/${item.id}`)
  }

  console.log('d', item.title)

  return (
    <div className='card' onClick={showD}>
      <figure>
        <img src={item?.img} alt={item?.title} />
      </figure>
      <p className='title'>{String(item?.title)}</p>
      <p className='price'>₩ {item?.price.toLocaleString()}</p>
      <p className='new'>{item?.new == true ? "NEW" : ""}</p>
    </div>
  )
}

export default Card