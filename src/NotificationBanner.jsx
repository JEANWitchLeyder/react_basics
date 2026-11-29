export default function({message,type="info"}){
 return (
    <p className={`notification ${type}`}>{message}</p>
 );
}