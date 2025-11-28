import React from 'react'
import { useNavigate } from 'react-router';

const Login = ({ setLoginOk }) => {
  // form >> 입력받은 정보를 가지고 백엔드로 보내고 싶을 때,,
  // login 버튼을 누르면 새로고침이 됨
  // form 안에 버튼이 있고 그 버튼의 타입이 submit이면 onClick은 안됨 > onSubmit

  const navigate = useNavigate();

  const login = (event) => {
    event.preventDefault();
    // form이 새로고침 방지
    // console.log('login function issue')
    setLoginOk(true)
    navigate('/')
  }


  return (
    <div id='login'>
      <form onSubmit={(event) => login(event)}>
        {/* // form에서 주는 이벤트가 있는데 그 이벤트를 가져옴 */}
        <div className='idpw'>
          <div className='id'>
            <label htmlFor='id'>아이디</label>
            <input type='text' id='id' />
          </div>

          <div className='pw'>
            <label htmlFor='pw'>비밀번호</label>
            <input type='password' id='pw' />
          </div>

          <button type='submit' >LOGIN</button>
        </div>

      </form>

    </div>
  )
}

export default Login