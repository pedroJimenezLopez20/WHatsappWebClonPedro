function Personaje({id, name, occupation, age, status, phrases, fn}){
    return(
        <div className="w-auto h-auto border-2 border-gray-200
        inline-flex flex-col justify-between items-center
        rounded-2x1 p-2.5 m-2
        group hover:bg-yellow-100 hover:border-yellow-200 hover:scale-105">
            <img src={"https://cdn.thesimpsonsapi.com/500/character/"+id+".webp"}
                className="w-[150px] h-[150px] p-2 shadow-2x1 rounded-2xl
                group-hover:rotate-4 group-hover:bg-yellow-100
                group-hover:shadow-yellow-300"
                alt={name}/>
            <p className="font-bold m-2 mt-4 truncate w-40">{name}</p>
            <p className="font-normal truncate w-32 text-center">{occupation}</p>
            <div className="Flex">
            {age&&<p className="border-2 border-gray-200 rounded-full min-w-[50px] text-center m-2 text-xs">{age}</p>}
            <p className={"border-2 border-gray-200 rounded-full min-w-[50px] text-center m-2 text-xs font-medium "
                +(status=="Alive"?"text-green-600 bg-green-100 ":"text-red-600 bg-red-100 ")}>
                {status}</p>
                        </div>
            <p className='italic truncate w-32 text-center'>{phrases}</p>
            <button onClick={()=>{fn(id)}}className="rounded-full border-1 p-1 text-xs m-2 bg-red-300 border-red-600">Borrar</button>
        </div>
    );
}
export default Personaje;