import React from 'react'

const DisplayRequests = (props) => {
  return (
        <div className='explore-result'>
            <p><b>Map Location:</b> <a href={props.propertyId + '/'}>{props.propertyId}</a></p>
            <p><b>Requested by:</b> {props.requester}</p>
            <p><b>Survey Number:</b> {props.surveyNo}</p>
            <p><b>State:</b> {props.state}</p>
            <p><b>District:</b> {props.district}</p>
            <p><b>City:</b> {props.city}</p>
          
            <button className='accept-req' onClick={() => {props.acceptReq(props.index, props.reqNo)}}><b>Accept Request</b></button>
        </div>
  )
}

export default DisplayRequests