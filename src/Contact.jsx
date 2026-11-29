import {ActionButton} from './ActionButton';

import React from 'react'

const Contact = () => {
  const handleSendMessage=()=>{
    alert("Sending your message");
  }
  return (
     <div>
        <h2>Contact</h2>
        <ActionButton text="Send Message" onClick={handleSendMessage}/>
     </div>
  )
}

export default Contact