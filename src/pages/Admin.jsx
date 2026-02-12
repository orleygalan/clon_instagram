import { ref, uploadBytes } from "firebase/storage";
import { storage } from "../config/firebaseSDK";
import { useState } from "react";

export default function Admin() {
  const [image, setImage] = useState(null);
  
  const handleFormFIle = async (e) => {
    e.preventDefault();
    console.log('se ejecuta primero');

    const mountainImagesRef = await ref(storage, `imagenes/${image.name}`);

    console.log('este es intermedio');
    
    
    await uploadBytes(mountainImagesRef, image);
    console.log('se ejecuta despues');
    
    
  };
  

  return (
    <>
      <form action="" onSubmit={handleFormFIle}>
        <label htmlFor="subirImagen" className=" text-blue-800 ">
          Subir Imagen
        </label>
        <input
          id="subirImagen"
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <button type="submit"> Enviar </button>
      </form>
    </>
  );
}
