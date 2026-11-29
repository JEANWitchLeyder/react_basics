import {ActionButton} from './ActionButton.jsx';

export const Newsletter = ()=>{
    const handleSubscribe=()=>{
        alert("Thank you for subscribing");
    };
    return(
      <div>
        <h2>Subscribe to our Newsletter</h2>
        <ActionButton text="Subscribe" onClick={handleSubscribe}/>
      </div>
    );
}