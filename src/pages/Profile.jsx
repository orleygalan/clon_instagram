// import authGoogle from "../config/authGoogle";

// export default function Profile() {
//   return (
//     <div>
//       <button onClick={() => authGoogle()}>Login</button>
//       Profile
//     </div>
//   );
// }

import { useState } from "react";

export default function Profile() {
  const [siguiendo, setSiguiendo] = useState(false);

  return (
    <div className="min-h-screen w-screen bg-gray-100 flex justify-center items-start my-10 pb-10">
      <div className="bg-white w-full shadow px-6">

        <div className="flex gap-6 items-center">
          <img
            src="https://i.pravatar.cc/150"
            alt="Perfil"
            className="w-28 h-28 rounded-full"
          />

          <div className="flex-1">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">orley_galan</h2>

              <button
                onClick={() => setSiguiendo(!siguiendo)}
                className={
                  siguiendo
                    ? "px-4 py-2 rounded-lg bg-gray-300 text-black"
                    : "px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                }
              >
                {siguiendo ? "Siguiendo" : "Seguir"}
              </button>
            </div>

            <div className="flex gap-4 mt-3 text-sm">
              <span>
                <b>9</b> publicaciones
              </span>
              <span>
                <b>120</b> seguidores
              </span>
              <span>
                <b>80</b> siguiendo
              </span>
            </div>

            <div className="mt-3 text-sm">
              <p className="font-semibold">Orley Galán</p>
              <p className="text-gray-600">Frontend Developer | React</p>
            </div>
          </div>
        </div>

        
        <div className="grid grid-cols-3 gap-2 mt-6">
          {Array.from({ length: 9 }).map((_, i) => (
            <img
              key={i}
              src={`https://picsum.photos/200?random=${i}`}
              alt="post"
              className="w-full h-32 object-cover rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
