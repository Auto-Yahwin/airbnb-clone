import React from 'react';


export default function Section(props) {

    let tag
    if (props.avail===0) {
        tag='SOLD OUT'
    } else if (props.country==='Online') {
        tag='ONLINE'
    }

    return(
        <div className='sect'>
            <img src={`${process.env.PUBLIC_URL}/images/${props.image}`} className='cover' alt={props.alt} />
            {tag && <div className='float-div'><p>{tag}</p></div>}
            <div className='div1'>
                <img src={`${process.env.PUBLIC_URL}/images/star.png`} className='star' alt="star" />
                <p>{props.rating}</p>
                <p>({props.count})</p>
                <span>.</span>
                <p>{props.country}</p>
            </div>
            <p>{props.description}</p>
            <p>From <b>${props.cost }</b>/ person</p>
        </div>
    )
}