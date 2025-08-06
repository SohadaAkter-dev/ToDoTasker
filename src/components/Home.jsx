import { useEffect } from "react";
import { useSelector } from "react-redux";
import { getAllTodos } from "../API/Api";

const Home = () => {
    useEffect(()=>{
        getAllTodos()
    },[])
    const allTodo = useSelector((state)=> state.allTodos.total)
    return ( 
     <div>
        <div className='flex justify-between gap-5'>
            {
                allTodo.map((item,i)=>{
                    return(
                        <div key={i} className='p-5 bg-blue-500 font-bold text-white'>
                        <h1>{item._id}</h1>
                        <h1>{item.total}</h1>
                        </div>
                    )
                })
            }
        </div>
     </div> 
    );
};

export default Home;