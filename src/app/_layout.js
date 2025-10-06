
import { Stack} from 'expo-router'
import ListProvider from '../../ContextApi/ContextApi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export default function MainLaout(){
  return (
    <QueryClientProvider client={queryClient}>
      <ListProvider>
        <Stack screenOptions={{headerShown:false}}>
            <Stack.Screen name='Auth' />
            <Stack.Screen name='mainApp' />
            <Stack.Screen name='messageModal' options={{presentation:'modal',headerShown:true}} />
        </Stack>
      </ListProvider>
    </QueryClientProvider>
  )
}
