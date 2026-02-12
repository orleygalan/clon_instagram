import { useEffect, useState } from "react";
import Encabezado from "../components/Encabezado";
import { FaHeart, FaRegComment } from "react-icons/fa";
import { FiSend } from "react-icons/fi";

export default function Home() {
  const [dataMortyn, setDataMortyn] = useState([]);

  // useEffect(() => {
  //   fetch("https://rickandmortyapi.com/api/character")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setDataMortyn(data.results);
  //     })
  //     .catch((err) => {
  //       console.error("Error", err);
  //     });
  // }, []);

  useEffect(() => {
    const rickandmorty = async () => {
      try {
        const res = await fetch("https://rickandmortyapi.com/api/character");

        const data = await res.json();
        setDataMortyn(data.results);
        console.log(data);

      } catch (error) {
        console.error("Error :", error.message);
      }
    };
    rickandmorty();
  }, []);


  console.log(dataMortyn);

  return (
    <div className="w-full">
      <Encabezado />

      <div className="w-screen flex flex-col items-center">
        {dataMortyn.map((items) => (
          <div key={items.id} className=" bg-[white]/70 p-2 my-3 shadow-2xl ">
            <div className="py-4 flex items-center gap-5">
              <div className="w-10 h-10 bg-white rounded-full ">
                <img src={items.image} alt="" className="rounded-full" />
              </div>
              <small> {items.name} </small>
            </div>
            <div className="flex flex-col items-center">
              <img src={items.image} alt="" className="max-w-[90%] " />
            </div>
            <div className="flex justify-start w-full gap-5 py-5 ">
              <FaHeart />
              <FaRegComment />
              <FiSend />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
