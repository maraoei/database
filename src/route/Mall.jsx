import React, { useEffect, useState } from 'react'
import { Routes, Route } from "react-router";
import Prods from './Prods'
import Login from './Login'
import ProdDtail from './ProdDtail'
import Header from './Header'
import './Mall.css'
import PrivateRoute from './PrivateRoute';

const Mall = () => {
  // 1. 3개 페이지(전체상품, 로그인, 상품상세)
  // 1-1 헤더
  // 2. 전체 상품페이지에서는 상품 전체
  // 3. 로그인 버튼을 누르면 로그인 페이지나옴
  // 4. 상품디테일 눌렀으나 로그인 안되어있으면 로그인페이지
  // 5. 로그인 되어있을 경우 상품 상세페이지
  // 6. 로그아웃 버튼 누르면 로그아웃
  // 7. 로그아웃이 되면 상품 디테일 페이지 볼 수 없다
  // 8. 로그인 하면 로그아웃, 로그아웃하면 로그인이보인다
  // 9. 상품검색을 할 수 있다

  // 로그인 상태(true=로그인, false=로그아웃 상태)
  const [loginOk, setLoginOk] = useState(false)

  // 로그인 확인
  useEffect(() => {
    console.log('login', loginOk)
  }, [loginOk])


  return (
    <div>

      <Header loginOk={loginOk} />

      <Routes>
        <Route path="/" element={<Prods />} />
        <Route path="/login" element={<Login setLoginOk={setLoginOk} />} />
        <Route path="/product/:id" element={<PrivateRoute loginOk={loginOk} />} />
        {/* 상세페이지 갈 때 PrivateRoute를 호출 */}
      </Routes>

    </div>
  )
}

export default Mall