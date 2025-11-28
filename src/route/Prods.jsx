import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './Card'
import { useSearchParams } from 'react-router'

const Prods = () => {

  // ui에 보여주는거 어디에 저장? use
  const [productList, setProductList] = useState([])

  // url에있는 쿼리값 읽어오기
  const [query, setQuery] = useSearchParams()

  const getProducts = async () => {
    // 쿼리값 읽어오기 / 없으면 공백
    let searchQuery = query.get('q') || ""
    console.log("sq", searchQuery)

    let url = `https://my-json-server.typicode.com/maraoei/database/products?q=${searchQuery}`
    // let response = await fetch(url)
    // let data = await response.json()
    // console.log(data)

    try {
      let response = await axios.get(url)
      console.log(response.data)
      setProductList(response.data)
    } catch (error) {
      console.log("error")
    }
    // try … catch 구문 : 에러를 처리하기위해 사용되는 구문
    // try{에러가 발생할 가능성이 있는 코드} catch(error){에러가 발생했을 때 실행되는 코드}

  }


  useEffect(() => {
    getProducts()
  }, [query])

  return (
    <div id='products'>

      {productList.map((item, i) => (
        <Card key={i} item={item} />
      ))}

    </div>
  )
}

export default Prods