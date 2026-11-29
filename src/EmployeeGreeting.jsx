import {useState} from 'react'

export default function EmployeeGreeting(){
    const [employeeName, setEmployeeName] = useState('');

    function handleNameChange(event){
        setEmployeeName(event.target.value);
    }

    function handleRemoveEmployeeName(){
        setEmployeeName('');
    }

    return (<section className="panel">
        <h2>Accueil de l'employé</h2>
        <label for="employee-name">Nom de l'employé</label>
        <input 
        type="text" 
        id="employee-name" 
        value={employeeName}
        onChange={handleNameChange} 
        placeholder="Exemple: Nadia"/>
        <p>Bonjour, <strong>{employeeName || 'visiteur'} </strong> !</p>

        <button 
        type="button" 
        onClick={handleRemoveEmployeeName}>
            Effacer
        </button>
    
    </section>);
}