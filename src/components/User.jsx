import React from 'react'
import { Card, ListGroup } from 'react-bootstrap'
import './User.css' // Import du fichier CSS

const User = ({user}) => {
  return (
    <div className="user-card-wrapper">
      <Card className="user-card">
        <ListGroup variant="flush" className="user-list-group">
          <ListGroup.Item className="user-item user-name">{user.name}</ListGroup.Item>
          <ListGroup.Item className="user-item user-email">{user.email}</ListGroup.Item>
          <ListGroup.Item className="user-item user-phone">{user.phone}</ListGroup.Item>
          <ListGroup.Item className="user-item user-company">{user.company.name}</ListGroup.Item>
        </ListGroup>
      </Card>
    </div>
  )
}

export default User