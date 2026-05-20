import {useEffect, useState} from "react";
import Personaje from "./Personaje";

function ListaPersonajes(){

function handleBorrar(id){
    setLista(lista.filter(e=>e.id!=id))
}

    const[lista, setLista]=useState([])
    useEffect(()=>{
        fetch("https://thesimpsonsapi.com/api/characters")
        .then(response=>response.json())
        .then(data=>{
            const arr= data.results.map(e=>({id:e.id, nombre:e.name, occupation:e.occupation, age:e.age, estado:e.status, phrases:e.phrases[0]
            }))
            setLista(arr)
        })
    }
    , [])
    return(
        <div className="flex flex-wrap">
            {lista.map(e=><Personaje id={e.id} name={e.nombre} occupation={e.occupation}
                            age={e.age} status={e.estado} phrases={e.phrases} fn={handleBorrar}/>)}
        </div>
    )
}

export default ListaPersonajes;