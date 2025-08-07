import React, { useEffect, useState } from 'react'
import User from './User'
import axios from 'axios'

const UserList = () => {
    //useState qui va hébergé mon tableau (API)
    const [users, setUsers] = useState([])
    
    //la fonction va etre appelé a chaque fois que le composant est en vue dans le browser : consommer API
    useEffect(() => {
         axios.get("https://jsonplaceholder.typicode.com/users")
         .then(res=> setUsers(res.data)) 
         .catch ((err)=> console.log(err))
         
    }, []);
    console.log(users)
  return (
    <div>
      UserList
      <User/>
    </div>
  )
}

export default UserList
