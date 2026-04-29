import React, { useState,useEffect } from 'react'
import axios from 'axios';
import { Container, HStack ,Image} from '@chakra-ui/react';
import Loader from './Loader';


const Coins = () => {

    const[data,setData] = useState([]);
    const[loading,setLoading] =useState(true);
    const[error,setError] =useState(" ");
    
    const fetchData = async ()=>{

        try {

            const res = await axios.get("https://api.coingecko.com/api/v3/exchanges");
            setData(res.data);
            console.log(res.data);
            setLoading(false);
        } catch (error) {
            setError(error.message);
        }
    }

    useEffect(() => {
      fetchData();
    }, [])
    
  return (
    <div>Coins
    {error !== " " && <h2>{error}</h2>}
    <Container maxW={"container.xl"}>
    {
        loading ?( <Loader/>) : (
            <>
                <HStack wrap={'wrap'}>
                  {
                    data.map((i)=>(
                      <>
                        <Image src={i.image} w={'20'} h={'20'} objectfit={"contain"} alt ={"exchange"}/>
                        <div>{i.name}</div>
                      </>
                    ))
                  }
                    
                </HStack>
            </>
        )
    }
    </Container>
    </div>
  )
}

export default Coins
