import { useState } from 'react';

export default function DepartmentSelector() {
  const [selectedDepartment, setSelectedDepartment] = useState('');

  const handleUpdateDepartmentName = (departmentName) => {
    setSelectedDepartment(departmentName);
  };

  const handleResetDepartment = () => {
    setSelectedDepartment('');
  };

  return (
    <section className="panel">
      <h2>Choisir un département</h2>

      <p>
        Département sélectionné :{' '}
        <strong>{selectedDepartment || 'Aucun'}</strong>
      </p>

      <div className="department-controls">
        <button
          type="button"
          onClick={() => handleUpdateDepartmentName('Accueil')}
        >
          Accueil
        </button>

        <button
          type="button"
          onClick={() => handleUpdateDepartmentName('Archives')}
        >
          Archives
        </button>

        <button
          type="button"
          onClick={() => handleUpdateDepartmentName('Documents')}
        >
          Documents
        </button>
      </div>

      <button type="button" onClick={handleResetDepartment}>
        Réinitialiser
      </button>
    </section>
  );
}