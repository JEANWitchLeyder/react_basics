export default function TaskItem({task}){
    return (
        <li className="className">
            <h3>{task.title}</h3>
            <p>{task.deadline}</p>
        </li>
    );
}