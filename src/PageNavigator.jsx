import {useState} from 'react'

export default function PageNavigator(){
    const [currentPage, setCurrentDocument] = useState(1);
    
    const handlePrevDocument = ()=>{
       if(currentPage > 1){
        setCurrentDocument(currentPage - 1);
       }
    };
    const handleNextDocument = ()=>{
        setCurrentDocument(currentPage + 1);
    };
    const handleResetDocument = ()=>{
        setCurrentDocument(1);
    };

    return (
      <section className="panel">
        <h2>Aperçu du document</h2>
        <p>Page actuelle : <strong>{currentPage}</strong></p>
        
        <div className="page-controls">
            <button type="button" onClick={handlePrevDocument}>Précédent</button>
            <button type="button" onClick={handleNextDocument}>Suivant</button>
            <button type="button" onClick={handleResetDocument}>Reinitialiser</button>
        </div>
      </section>
    );
}