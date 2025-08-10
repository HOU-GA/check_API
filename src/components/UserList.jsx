import React, { useEffect, useState } from 'react'
import User from './User'
import axios from 'axios'
import './UserList.css' // Import du fichier CSS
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
    <div className="user-list-container">
      <h1 className="user-list-title">Liste des Utilisateurs</h1>
      <div className="user-list-grid">
        {users.map((user) => (
          <User user={user} key={user.id} className="user-card" />
        ))}
      </div>
    </div>
  )
}

export default UserList