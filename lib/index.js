import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useList } from "../ContextApi/ContextApi"
import { db } from "../firebase"
import { addDoc, collection, getDocs, query, where } from "firebase/firestore"


// inser new user to firestor
export const insertUser = ()=>{
    const queryClient = useQueryClient()
    const {userAuthProviderData} = useList()

    return useMutation({
        async mutationFn(data){
            await addDoc(collection(db,'userList'),data).catch(err=>console.log(err))
        },
        async onError(){
            Alert.alert('user not created')
        }
    })
}


// get users list from firestor

export const getUsersList =()=>{
    return useQuery({
        queryFn:async()=>{
            const querySnapshot = await getDocs(collection(db,'userList'))
            if(querySnapshot.docs.length === 0) throw new Error('not fond')
            return querySnapshot.docs.map(doc =>({$id: doc.id, ...doc.data() }))
        },
        queryKey:['rom'],
    })
    
}


// add new message 

export const insertMessage = ()=>{
   
    return useMutation({
        async mutationFn(data){
            await addDoc(collection(db,'messages'),data).catch(err=>console.log(err))
        },
        async onError(){
            Alert.alert('messages not registred')
        }
    })
}

// request messages

export const getMessageList =({value})=>{

    const queryCleint = useQueryClient()
  
    return useQuery({
        queryFn:async()=>{

            await queryCleint.setQueryData(['getMessages'],[])
            
            const query1 = query(collection(db,'messages'),where('reciver','==',value[0]))
            
            const querySnapshot = await getDocs(query1)
            
            return querySnapshot.docs.map(doc => ({ $id: doc.id, ...doc.data() }))
            
        },
        queryKey:['getMessages'],
    })
    
}