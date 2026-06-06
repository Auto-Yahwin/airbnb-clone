import React from 'react';
import './index.css';
//import favicon from '../public/images/favi.png'

export default function Nav() {
    return(
        <div className='nav'>
            <img src={`${process.env.PUBLIC_URL}/images/favi.png`} alt='airbnb logo'/>
        </div>
    )
}