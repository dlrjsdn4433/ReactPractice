import React from "react"
import {useDrag} from "react-use-gesture"
import {useSpring, animated} from "react-spring"
import { useState,useEffect } from "react"

export default function UITest (){

    const {useState,useEffect} = React

    const pos = useSpring({
        x:0,
        y:0
    })

    const bindPos = useDrag((params)=>{
        pos.x.set(params.offset[0]);
        pos.y.set(params.offset[1]);
    });

    


    

    return (
        <>
        <animated.div {...bindPos()} style={{
            x: pos.x,
            y: pos.y,
            backgroundColor: 'black',
            width:100,
            height:100,
            color: 'white'
            }}>
            UI 이동 테스트 
        </animated.div>
        <button onClick={handleClick}>제자리버튼</button>
        </>
    )
}