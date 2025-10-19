import React from "react";
import { useEffect } from "react";

export default function Button(){

    useEffect(()=>{
        console.log('useEffect 사용해보기')
    })

    return(
        <button>제자리로</button>
    )
}