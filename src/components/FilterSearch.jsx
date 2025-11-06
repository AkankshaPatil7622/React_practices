import React, { useState } from 'react'

function FilterSearch() {
    const [search,setSearch] = useState();
    const [val,setVal] = useState("");
    let fruits = ["apple","banana","mango","kiwi","chikoo","cherry","strawberry","kashew"];
    function find(e){
        val = e.target.value;
        fruits.map((f)=>{
            for(let i = 0; i < f.length; i++){
                if(val == f[i]){
                setVal(f[i]);
            }
            else{
                setVal("Not found")
            }
            }
            
        })
    }
  return (
    <>
    <div className='container'>
        <h1>Search Filter</h1>
        <form>
            <input type="text" onChange={find} />
        </form>
        <b></b>
        {val}
       {search}
    </div>
    </>
  )
}

export default FilterSearch
