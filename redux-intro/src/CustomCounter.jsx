import { useState} from "react";
import { useDispatch } from "react-redux"; // import dispatch to use it to dispatch fn to store.
import { CustomIncreaser } from "./Slicer1";

export default function CustomCounter(){
    
    const [number,setNumber] = useState("");
    const dispatch = useDispatch(); // use to disptach that fn to store.

    function handleClick(){
        dispatch(CustomIncreaser(Number(number)));
        setNumber(""); // to clear input value
    }

 
    
    return(
        <>
        <br></br>
        <br></br>
        <input style={{"height":"25px"}} type="number" value={number} onChange={(e)=> setNumber(e.target.value)} />
        <button style={{"margin":"15px"}} onClick={handleClick}>Change</button>
        </>
    )
}