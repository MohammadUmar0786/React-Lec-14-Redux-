import {useSelector, useDispatch} from "react-redux";
import { Increment, Decrement, Reset } from "./Slicer1";

export default function Counter(){

     const count = useSelector((state)=>state.slice1.count);
     const dispatch = useDispatch();

    console.log(Increment());
    //console.log(Decrement());

    return(
        <>
        <h1>Counter is {count}</h1>
        <button style={{"margin":"10px"}} onClick={()=>dispatch(Increment())}>Increment</button>
        <button style={{"margin":"10px"}} onClick={()=>dispatch(Decrement())}>Decrement</button>
        <button style={{"margin":"10px"}} onClick={()=>dispatch(Reset())}>Reset</button>
        </>
    )
}