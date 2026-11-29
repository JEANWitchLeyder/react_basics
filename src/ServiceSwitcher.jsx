import { useState } from 'react';

const services = [
  {
    id: 'printing',
    label: 'Impression',
    description: 'Imprimer les documents du laboratoire.'
  },
  {
    id: 'scanning',
    label: 'Numérisation',
    description: 'Créer une copie numérique des documents.'
  }
];

export default function ServiceSwitcher() {
  const [selectedServiceId, setSelectedServiceId] = useState('printing');

  function handleServiceClick(serviceId) {
    setSelectedServiceId(serviceId);
  }

  const selectedService = services.find(function (service) {
    return service.id === selectedServiceId;
  });

  return (
    <section className="panel dashboard-tabs">
      <h2>Services disponibles</h2>

      <div className="dashboard-controls">
        {services.map(function (service) {
          return (
            <button
              key={service.id}
              type="button"
              className={
                selectedServiceId === service.id
                  ? 'dashboard-button active'
                  : 'dashboard-button'
              }
              onClick={() => handleServiceClick(service.id)}
            >
              {service.label}
            </button>
          );
        })}
      </div>

      {selectedService && (
        <article className="dashboard-content">
          <h3>{selectedService.label}</h3>
          <p>{selectedService.description}</p>
        </article>
      )}
    </section>
  );
}