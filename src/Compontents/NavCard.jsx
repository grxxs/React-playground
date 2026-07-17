export default function NavCard({ name, componentName }) {
  const fileName = `${import.meta.env.BASE_URL}${name}.png`;
  return (
    <div className="navComponent">
      <img src={fileName} alt="component photo" className="componentPhoto" />
      <p>{componentName}</p>
      {console.log(fileName)}
    </div>
  );
}
