import { onAuthStateChanged } from "firebase/auth";
import { createContext,useContext, useEffect, useState } from "react";
import { auth } from "../firebase";
import { useRouter } from "expo-router";


const newList = createContext()
export const useList = ()=> useContext(newList)

export default function ListProvider({children}){

    const [userAuthProviderData,setUserAuthProviderData] = useState(null)
    const navigation = useRouter()
    useEffect(()=>{
        const getAuthOnLoade = onAuthStateChanged(auth,(user)=>{
            if(user){
                setUserAuthProviderData(user)
                navigation.replace('/mainApp/home')
            }else{
                setUserAuthProviderData(null)
                navigation.replace('/Auth/login')
            }
        })
        return ()=>getAuthOnLoade()
    },[])


    return(
        <newList.Provider value={{userAuthProviderData,setUserAuthProviderData}}>
            {children}
        </newList.Provider>
    )
}

