import { useState } from "react";

export default function DocumentTitlePreview(){
     const [documentName, setDocumentName] = useState('');
    
     const handleChangeDocumentName = (event)=>{
        setDocumentName(event.target.value);
     }
     const handleResetButton = ()=>{
        setDocumentName('');
     }

    return (
        <section class="panel">
        <h2>Préparer un document</h2>
      
        <label for="document-title">Titre du document</label>
        <input
          id="document-title"
          type="text"
          placeholder="Exemple : Contrat de Marc"
          onChange={handleChangeDocumentName}
          value={documentName}
        />
      
        <p>Aperçu : <strong>{documentName}</strong></p>
      
        <button type="button" onClick={handleResetButton}>Réinitialiser</button>
      </section>
    )
}