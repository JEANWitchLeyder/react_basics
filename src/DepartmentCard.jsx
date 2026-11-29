export default function DepartmentCard({name,employeeCount,manager}){
   return (
      <article className="department-card">
        <h3>Name: {name}</h3>
        <p>Employee Count: {employeeCount}</p>
        <p>Manager: {manager}</p>
      </article>
   );
}