import {useState} from 'react'

export default function EmployeeAvalability(){
   const [isAvailable, setIsAvailable] = useState(true);
  
   function handleToggleAvailability(){
    setIsAvailable(()=>!isAvailable);
   }

    return (<section className="panel">
        <h2>Disponibilité de Nadia Pierre</h2>
        <p>Statut : <strong>
           {isAvailable ? 'Disponible' : 'Indisponible'}
            
            </strong></p>

        <button type="button" onClick={handleToggleAvailability}>Changer la Disponibilité</button>
    </section>);
}