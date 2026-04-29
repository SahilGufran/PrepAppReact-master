import { Button, HStack } from '@chakra-ui/react'
import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
     <HStack p={"4"} shadow={"base"} bgColor={"gray"} >

        <Button variant={"unstyled"} color={"white"} >
            <Link to="/">Home</Link>
        </Button>
        <Button variant={"unstyled"} color={"white"} >
            <Link to="/Coins">Coins</Link>
        </Button>
        <Button variant={"unstyled"} color={"white"} size={'10px'}>
            <Link to="/Blog" size="larger">Blog</Link>
        </Button>
        <Button variant={"unstyled"} color={"white"}>
            <Link to="/Form" >Form</Link>
        </Button>
        <Button variant={"unstyled"} color={"white"}>
            <Link to="/login" >Login</Link>
        </Button>
     </HStack>
    </div>
  )
}

export default Header
