import React, { createContext, useState } from 'react'
export let AuthContext = createContext()

const AuthProvider = (props) => {
    const [user , setUser]=useState(()=>{
        return localStorage.getItem('user')?JSON.parse(localStorage.getItem('user')):null
    })

    let login = (userData)=>{
        setUser(userData)
        localStorage.setItem('user' , JSON.stringify(userData))
    }


    let logout = ()=>{
        setUser(null)
        localStorage.removeItem('user')
    }

  return (
    <div>
      <AuthContext.Provider value={{user , login , logout}}>
        {props.children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider
