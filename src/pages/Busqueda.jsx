import { useAuth } from "../context/AuthProvaider"

export default function Busqueda() {

    const {userInfo} = useAuth()
    console.log(userInfo, 'busqueda');
    
    return(
        <div>
            Bienvenido a Busqueda
            
        </div>
    )
}