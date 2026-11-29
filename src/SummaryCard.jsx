export default function SummaryCard({label,value,description}){
    return (<article className="summary-card">
        <h2>{label}</h2>
        <strong>{value}</strong>
        <p>{description}</p>
    </article>);
}