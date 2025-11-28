import React from 'react'
import { Navigate } from 'react-router'
import ProdDtail from './ProdDtail'

const PrivateRoute = ({ loginOk }) => {
  // loginOk 가 true? false?
  return loginOk == true ? <ProdDtail /> : <Navigate to='/login' />
}

export default PrivateRoute