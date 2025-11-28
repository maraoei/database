import React from 'react'
import { useNavigate } from 'react-router'


const Header = ({ loginOk }) => {
  const categories = ['New Arrivals', 'Tees', 'Outerwear', 'Sweats', 'Tops&Shirts', 'Knits', 'Pants', 'Shorts', 'Denim', 'Headwear', 'Sunglasses', 'Accessories']

  const navigate = useNavigate()

  const goToLogin = () => {
    navigate('/login')
  }

  const search = (e) => {
    // console.log("key press")
    if (e.key === "Enter") {
      console.log("key", e.key)     // enter 키만 받을 수 있게 해놨다..
      // 입력한 검색어를 읽어와서 url 바꿔준다..
      // event 안에 value가 있음
      let keyword = e.target.value
      // console.log(keyword)

      // 검색어를 url에 넣어줌
      navigate(`/?q=${keyword}`)

    }
  }

  return (
    <div id='header'>
      <div className="top">
        <h1><a href="/"><img src="/mall/logo.png" alt="logo" /></a></h1>

        <div className="right">
          <div className="search">
            <figure>
              <img src="/mall/search.png" alt="search" />
            </figure>
            <input type="text" onKeyPress={(e) => search(e)} />
          </div>

          <div className="login" onClick={goToLogin} >
            <p>{loginOk ? "Logout" : "login"}</p>
          </div>

        </div>
      </div>

      <div className="nav">
        <ul>
          {categories.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

    </div>
  )
}

export default Header
