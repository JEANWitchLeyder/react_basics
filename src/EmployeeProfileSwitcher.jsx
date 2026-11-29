import { useState } from "react";

export default function EmployeeProfileSwitcher(){
    const [currentEmployeeTab,setCurrentEmployeeTab] = useState('nadia');

    const handleSwitchEmployeetab = (selectedTab)=>{
         setCurrentEmployeeTab(selectedTab);
    }

    return(
        <section class="panel dashboard-tabs">
        <h2>Consulter un profil fictif</h2>
      
        <div class="dashboard-controls">
          <button type="button" className={
             currentEmployeeTab === 'nadia' ? 'dashboard-button active' : 'dashboard-button'
          }
          onClick = {()=>handleSwitchEmployeetab('nadia')}
          >
            Nadia
        </button>
          <button type="button" className = {
            currentEmployeeTab === 'marc' ? 'dashboard-button active' : 'dashboard-button'
          }
          onClick = {()=>handleSwitchEmployeetab('marc')}
          >
            Marc
            </button>
        </div>
      
        {
            currentEmployeeTab === 'nadia' && (
                <div class="dashboard-content">
                <h3>Nadia Pierre</h3>
                <p>Département : Archives</p>
                <p>Tâches restantes : 3</p>
              </div>
            )
        }
        
        {
            currentEmployeeTab === 'marc' &&(
                <div class="dashboard-content">
                <h3>Marc Antoine</h3>
                <p>Département : Accueil</p>
                <p>Tâches restantes : 5</p>
              </div>
            )
        }
        
      </section>
    );
}