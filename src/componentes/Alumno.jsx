import "../styles/app.css"
function Alumno({nombre, ape, edad="NO TIENE EDAD", img}){
    return(
    <div className="container">
        <img className="avatar" src={img?img:"https://www.productosbuly.com/wp-content/uploads/2021/06/Paco.jpg"}/>
        <div>
            <p>ALUMNO</p>
            <p>NOMBRE: {nombre}</p>
            <p>APELLIDOS: {ape}</p>
            <p>EDAD: {edad}</p>
        </div>
    </div>
)

}
export default Alumno