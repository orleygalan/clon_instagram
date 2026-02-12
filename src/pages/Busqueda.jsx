import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthProvaider";

export default function Busqueda() {
  // const {userInfo} = useAuth()
  // console.log(userInfo, 'busqueda');

  const [dragonBall, setDragonBall] = useState([]);
  const [mostrarInf, setMostrarInf] = useState(null);

  useEffect(() => {
    const dragonBallFunc = async () => {
      try {
        const res = await fetch("https://dragonball-api.com/api/characters");

        const data = await res.json();
        setDragonBall(data.items);
        // console.log(dragonBall);
      } catch (error) {
        console.error("Error :", error.message);
      }
    };

    dragonBallFunc();
  }, []);
  console.log(dragonBall);

  return (
    <>
      <h2 className="grid grid-cols-4">Bienvenido a Busqueda</h2>
      <div className="grid grid-cols md:grid-cols-3 lg:grid-cols-6 gap-4">
        {dragonBall.map((items) => (
          <div
            key={items.id}
            onMouseEnter={() => setMostrarInf(items.id)}
            onMouseLeave={() => setMostrarInf(null)}
            className=""
          >
            <div className={`aspect-square w-full bg-black flex flex-col items-center rounded-2xl relative ${mostrarInf === items.id ? "-rotate-y-180 duration-300 ease-in bg-black w-full h-full " : "duration-300 ease-in"} `}>
              {mostrarInf === items.id ? (
                <div>
                  <div className="bg-black/70 rounded-b-2xl w-full h-20 grid grid-cols-2 text-center">
                    <small className="text-white ">
                      <b>Ki :</b> {items.ki}
                    </small>
                    <small className="text-white ">
                      <b>Maximo Ki :</b> {items.maxKi}
                    </small>
                    <small className="text-white ">
                      <b>Nombre :</b> {items.name}
                    </small>
                  </div>
                </div>
              ) : (
                <div className="h-full">
                  <img src={items.image} alt="" className="h-full" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
