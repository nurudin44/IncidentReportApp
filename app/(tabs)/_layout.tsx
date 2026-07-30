import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function MainLayout(){
    return(
        <Tabs screenOptions={{tabBarActiveTintColor:'#b71c1c',headerTintColor:'#b71c1c'}}>
            <Tabs.Screen name='index' options={{
                title:'Report Incident',tabBarIcon:({color,size})=><MaterialCommunityIcons name='alert-decagram'size={size} color={color} />
            }} />
            <Tabs.Screen name='history' options={{
                title:'History log',tabBarIcon:({color,size})=><MaterialCommunityIcons name='history' size={size} color={color}/>
            }} />
        </Tabs>
    );
}