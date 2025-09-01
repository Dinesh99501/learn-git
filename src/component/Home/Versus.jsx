'use client'

import React from 'react';
import { Card, CardImg, CardBody, CardTitle, CardText, Button, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';



import 'bootstrap/dist/css/bootstrap.min.css';
import { redirect } from 'next/dist/server/api-utils';

function Versus() {
  const [count, setcount] = React.useState(0);

  if(!session){
    redirect('/login')
  }else{

    const handleClick = () => {
    setcount(count + 1);
  };
  }

  
  return (
      <Container className="d-flex justify-content-start mt-5">
    <div className="d-flex justify-content-center gap-4 p-4 ms-5  flex-wrap" >
        <Card style={{ width: '18rem' }}>
        <CardImg variant="top" style={{height: "200px" , width: "275px"}} src="https://as2.ftcdn.net/jpg/01/14/62/33/1000_F_114623372_ZUIjiBqg3GGiTkkvFzAk4GJ0zpqliJE7.jpg" />
        <CardBody>
          <CardTitle>India</CardTitle>
          <CardText>
            A short description about India.
          </CardText> 
          <Button onClick={handleClick} variant="primary">Like{count}</Button>
        </CardBody>
        </Card>
    </div>

    <div className='ms-3 d-flex align-items-center' >this is image</div>

      </Container>


  );
}

export default Versus;
