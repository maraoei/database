import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axios from 'axios'

const ProdDtail = () => {
  // 클릭한 url만 가져오기
  // api 호출은 useEffect

  let { id } = useParams()
  // let prams = useParams()
  // let id = prams.id        두 줄을 한 번에 적은거

  const [product, setProduct] = useState(null)

  const getProDetail = async () => {
    let url = ` https://my-json-server.typicode.com/maraoei/database/products/${id}`
    try {
      let respons = await axios.get(url)
      setProduct(respons.data)
    } catch (error) {
      console.error("에러")
    }
  }

  useEffect(() => {
    getProDetail()
  }, [])

  return (
    <div id='pd'>
      <figure>
        <img src={product?.img} alt={product?.title} />
      </figure>

      <div className="detail">
        <div className="info">
          <h3 style={{ textTransform: 'uppercase' }}>{product?.title}</h3>
          <h4>₩ {product?.price.toLocaleString()}</h4>
          <p>{product?.new ? "NEW" : ""}</p>
          <ul>
            {product?.size?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <button type='button'>쇼핑백에 추가</button>
      </div>
    </div>
  )
}

export default ProdDtail