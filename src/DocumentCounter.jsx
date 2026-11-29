import {useState} from 'react'

export default function DocumentCounter(){
    const [checkedCount, setCheckedCount] = useState(0);

    const handleAddDocument = (() => setCheckedCount(checkedCount + 1));
     
    return (
        <section className="panel">
          <h2>Documents comptés</h2>
    
          <p>{checkedCount}</p>
    
          <button type="button" onClick={handleAddDocument}>
            Ajouter un document
          </button>
        </section>
    );
}