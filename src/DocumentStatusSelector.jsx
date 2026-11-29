import {useState} from 'react'

export default function DocumentStatusSelector(){
    const [documentStatus, setDocumentStatus] = useState('');
    
    function handleUpdateStatus(status){
        setDocumentStatus(status);
    }
    function handleResetStatus(){
        setDocumentStatus('');
    }
    
    return(
        <section className="panel">
        <h2>Statut du document fictif</h2>
      
        <p>Document : Contrat de Marc</p>
        <p>Statut : <strong>{documentStatus || 'Non défini'}</strong></p>
      
        <div className="status-controls">
          <button type="button" onClick={()=>handleUpdateStatus('Reçu')}>Reçu</button>
          <button type="button" onClick={()=>handleUpdateStatus('À vérifier')}>À vérifier</button>
          <button type="button" onClick={()=>handleUpdateStatus('Incomplet')}>Incomplet</button>
        </div>
      
        <button type="button" onClick={handleResetStatus}>Effacer le statut</button>
      </section>
    );
}