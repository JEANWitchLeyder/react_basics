export default function DocumentCard({title,category,status="À vérifier"}){
  return(
    <article className="document-card">
        <h3>{title}</h3>
        <p>{category}</p>
        <p>{status}</p>
    </article>
  );
}
