export default function NavCard({ name, componentName }) {
  const fileName = `../public/${name}.png`;
  return (
    <div className="navComponent">
      <img src={fileName} alt="component photo" className="componentPhoto" />
      <p>{componentName}</p>
      {console.log(fileName)}
    </div>
  );
}
