import { useState } from 'react';

export default function DashboardTab() {
  const [currentTab, setCurrentTab] = useState('profil');

  function handleActiveButtonClick(selectedTab) {
    setCurrentTab(selectedTab);
  }

  return (
    <section className="panel dashboard-tabs">
      <h2>Espace employé</h2>

      <div className="dashboard-controls">
        <button
          type="button"
          className={
            currentTab === 'profil'
              ? 'dashboard-button active'
              : 'dashboard-button'
          }
          aria-pressed={currentTab === 'profil'}
          onClick={() => handleActiveButtonClick('profil')}
        >
          Profil
        </button>

        <button
          type="button"
          className={
            currentTab === 'documents'
              ? 'dashboard-button active'
              : 'dashboard-button'
          }
          aria-pressed={currentTab === 'documents'}
          onClick={() => handleActiveButtonClick('documents')}
        >
          Documents
        </button>

        <button
          type="button"
          className={
            currentTab === 'tasks'
              ? 'dashboard-button active'
              : 'dashboard-button'
          }
          aria-pressed={currentTab === 'tasks'}
          onClick={() => handleActiveButtonClick('tasks')}
        >
          Tâches
        </button>
      </div>

      {currentTab === 'profil' && (
        <div className="dashboard-content">
          <h3>Profil</h3>
          <p>Nadia Pierre travaille au département Archives.</p>
        </div>
      )}

      {currentTab === 'documents' && (
        <div className="dashboard-content">
          <h3>Documents</h3>
          <p>Deux documents fictifs sont à vérifier.</p>
        </div>
      )}

      {currentTab === 'tasks' && (
        <div className="dashboard-content">
          <h3>Tâches</h3>
          <p>Classer les documents reçus aujourd’hui.</p>
        </div>
      )}
    </section>
  );
}