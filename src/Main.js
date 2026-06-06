import React from 'react';
//import img from '../public/images/head-img.png'


export default function Main() {
    return(
        <div className='main'>
            <img src={`${process.env.PUBLIC_URL}/images/head-img.png`} alt="Header pic" className='head-img'/>
            <h1>Online Experiences</h1>
            <h4>Join unique interactive activities led by 
            one-of-a-kind host-all without leaving
             home</h4>
        </div>
    )
}