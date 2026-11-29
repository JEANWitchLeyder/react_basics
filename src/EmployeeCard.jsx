export default function EmployeeCard(){
  const employees = [
    {
      id: 'EMP-1',
      fullName: 'Nadia Pierre',
      department: 'Archives',
      pendingTasks: 3
    },
    {
      id: 'EMP-2',
      fullName: 'Marc Antoine',
      department: 'Accueil',
      pendingTasks: 5
    },
    {
      id: 'EMP-3',
      fullName: 'Clara Joseph',
      department: 'Documents',
      pendingTasks: 0
    }
  ];
  
  return (
    employees.map(function(employee){
     return(
      <article key={employee.id}>
      <h2>Employee Name: {employee.fullName}</h2>
      <p>Department: {employee.department}</p>
      <p>Tâche en attente: {employee.pendingTasks}</p>
     </article>
     )
    })
  );
    
 






}
/**
 * <article>
            <h2>Employee Name: {fullName}</h2>
            <p>Department: {department}</p>
            <p>Tâche en attente: {pendingTasks}</p>
        </article>
 * 
 * 
 * 
 */





