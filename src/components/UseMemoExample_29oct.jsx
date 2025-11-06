import { useCallback, useMemo, useState } from "react"
import Child29sept from "./Child29sept";

const UseMemoExample_29oct = () => {
    const [data, setData] = useState(3);
    const [count, setCount] = useState(0);

    const fun = useMemo(()=>{
        console.log("function calling");
        return data*10;
    },[])

    const fun1 = useCallback(() => {

    },[])
    return(
        <>
        <div>
            {fun}
            <Child29sept f={fun1}/>
            <p>{count}</p>
            <button onClick={()=>setCount(count+1)}>Count</button><br />
            <p>{data}</p>
            <button onClick={()=>setData(data*10)}>Data</button>
        </div>
        </>
    )
}

export default UseMemoExample_29oct;