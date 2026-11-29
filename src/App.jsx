import { useState } from 'react'
import heroImg from './assets/hero.png'
import DashboardHeader from './DashboardHeader';
import EmployeeCard from './EmployeeCard';
import SummaryCard from './SummaryCard';
import TaskItem from './TaskItem';
import DocumentCard from './DocumentCard';
import DepartmentCard from './DepartmentCard';
import NotificationBanner from './NotificationBanner';
import CustomButton from './CustomButton.jsx';
import Panel from './Panel.jsx';
import Contact from './Contact.jsx';
import {Newsletter} from './Newsletter.jsx';
import DocumentCounter from './DocumentCounter.jsx';
import {Menu} from './Menu.jsx';
import PageNavigator from './PageNavigator.jsx';
import EmployeeAvalability from './EmployeeAvailability.jsx';
import EmployeeGreeting from './EmployeeGreeting.jsx';
import NotificationPreference from './NotificationPreference.jsx';
import DocumentTitlePreview from './DocumentTitlePreview.jsx';
import DepartmentSelector from './DepartmentSelector.jsx';
import DocumentStatusSelector from './DocumentStatusSelector.jsx';
import DashboardTabs from './DashboardTabs.jsx';
import EmployeeProfileSwitcher from './EmployeeProfileSwitcher.jsx';
import ServiceSwitcher from './ServiceSwitcher.jsx';
import './App.css';

export default function App(){
    const nadia = {
        fullName: 'Nadia Pierre',
        department: 'Archives',
        pendingTasks: 3
      };
      
      const marc = {
        fullName: 'Marc Antoine',
        department: 'Accueil',
        pendingTasks: 5
      };
      
      const clara = {
        fullName: 'Clara Joseph',
        department: 'Documents',
        pendingTasks: 0
      };

      const elise = {
        fullName: 'Élise Paul',
        pendingTasks: 0
      };

      const firstTask = {
        id: 'T-1',
        title: 'Vérifier le dossier de Clara Joseph',
        deadline: 'Aujourd’hui'
      };
      
      const secondTask = {
        id: 'T-2',
        title: 'Classer les documents reçus',
        deadline: 'Demain'
      };

      const archivesDepartment = {
        name: 'Archives',
        employeeCount: 4,
        manager: 'Nadia Pierre'
      };
      
      const receptionDepartment = {
        name: 'Accueil',
        employeeCount: 3,
        manager: 'Marc Antoine'
      };

      const handleTasksClick = ()=>{
        console.log("Consultation des tâches demandée");
      }

      const handleDocumentsClick = ()=>{
        console.log("Consultation des documents demandée");
      }

      const handleEmployeeClick = ()=>{
        console.log("Consultation des employés demandée");
      }

  return (<main>
    <ServiceSwitcher/>
    <EmployeeProfileSwitcher/>
    <DashboardTabs/>
    <DocumentStatusSelector/>
    <DepartmentSelector/>
    <DocumentTitlePreview/>
    <EmployeeGreeting/>
    <NotificationPreference/>
    <EmployeeAvalability/>
    <PageNavigator/>
    <DocumentCounter/>
    <Menu />
    <Newsletter/>
    <Contact/>
    <DashboardHeader/>
    <EmployeeCard {...nadia}/>
    <EmployeeCard {...marc} pendingTasks="10" />
    <EmployeeCard {...clara}/>
    <EmployeeCard {...elise}/>

    <section className="summary-grid">
         <SummaryCard label="Clients enregistrés" value={128} description="Clients fictifs du laboratoire"/>
         <SummaryCard label="Documents reçus" value={24} description="Documents ajoutés cette semaine"/>
         <SummaryCard label="Tâches restantes" value={0} description="Toutes les tâches sont terminées"/>
    </section>

    <ul>
        <TaskItem task={firstTask}/>
        <TaskItem task={secondTask}/>
    </ul>
    <DocumentCard title="Pièce d'Itentité de Clara" category="Identité" status="Reçu"/>
    <DocumentCard title="Contrat de Marc" category="Contrat" />
    <DocumentCard title="Justificatif de Nadia" category="Justificatif" status="Incomplet"/>
   
    <DepartmentCard {...archivesDepartment}/>
    <DepartmentCard {...receptionDepartment}/>
     
    <NotificationBanner message="Données fictives du laboratoire"/>
    <NotificationBanner message="Le document a été enregistré" type="warning"/>
  
  <Panel title="Documents">
  <DocumentCard title="Pièce d'Itentité de Clara" category="Identité" status="Reçu"/>
  <DocumentCard title="Contrat de Marc" category="Contrat" />
  </Panel>
  <Panel title="Informations">
    <p>Ce tableau de bord des données fictives</p>
  </Panel>
  <CustomButton text="Like"/>
  <CustomButton text="Comment"/>
  <CustomButton text="Share"/>

  <CustomButton text="Consulter les tâches" onAction={handleTasksClick}/>
  <CustomButton text="Consulter les documents" onAction={handleDocumentsClick}/>
  <CustomButton text="Consulter les employés" onAction={handleEmployeeClick}/>
  
  </main>);
}
