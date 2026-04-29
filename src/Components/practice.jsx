import axios from "axios";
import React,{useState,useEffects} from "react";



const Practice = () =>{

    const[data,setData] = useState([]);

    const fetchData = async () => {

        try{
            const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
            setData(res.Data);
            console.log(res.data);
            
        }catch(error){
            console.log(error);
        }
    }
    useEffects(()=>{
        fetchData();
    },[])

    return
};