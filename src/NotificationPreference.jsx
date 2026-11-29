import {useState} from 'react'

export default function NotificationPreference(){
    const [isDisabled, setIsDisabled] = useState(true)
    
    const handleActivateEnable = ()=>{
      setIsDisabled(previous => !previous);
    };
    return (
       <section className="panel">
        <h2>Préférences de notification</h2>
        <p>Notifications : 
            <strong>{isDisabled ? 'Désactivées' : 'Activées'}</strong>
        </p>

        <button type="button" onClick={handleActivateEnable}>
            Changer les notifications
        </button>
       </section>
    );
}