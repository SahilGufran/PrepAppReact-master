import React, { useState,useEffect } from 'react'
import axios from 'axios';
import { Container } from '@chakra-ui/react';
import Loader from './Loader';

const Blog = () => {

    const [data,setData] = useState([]);
    const [error,setError] = useState(" ");
    const [loading,setLoading] = useState(true);

    const fetchData = async () => {

        try {
            const res =  await axios.get("https://jsonplaceholder.typicode.com/posts");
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
    <div>
      {error !== " " && <h2>{error}</h2>}
    
      {

      loading ? (<Loader/>): (
      <>
       <Container>
          {  
            data.map((i) => (
              <div>
              <p>{i.title.toUpperCase()}</p>
              <p>{i.body}</p>
            </div>
      ))
      }


      </Container>
       </>
      )
      }
      
    </div>
  )
}

export default Blog
