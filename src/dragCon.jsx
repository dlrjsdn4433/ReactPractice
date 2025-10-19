import DragCont from "./dragContainer";
import React from "react";
// import { useState } from "react";

export default function DesktopIcon(props){

    // const [layout,setLayout] = useState({
    //     width:100,
    //     height:100,
    //     backgoundColor:'black',
    //     color:'white'
    // })
    const layout = {
        width:100,
        height:100,
        backgoundColor:'black',
        color:'white'
    }


    return(
        <DragCont>
            <div style={layout}>
                테스트입니다.
            </div>
        </DragCont>
    )
}