import { useAuth } from "@/context/AuthContext";
import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from "react-native-paper";


export default function SignIn(){
    const [email ,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const {login}=useAuth();
    const router=useRouter();
    

    const handleSignIn = async()=>{
        if(login(email,password)) {
            router.replace('/(tabs)');
        }
        
    };
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Incident / Emergency Portal Login</Text>
            <TextInput label="Email" value={email} onChangeText={setEmail} mode="outlined" style={styles.input} keyboardType="email-address" autoCapitalize="none"/>
        
            <TextInput label="Password" value={password} style={styles.input}  secureTextEntry  onChangeText={setPassword} mode="outlined" />
            <Button mode="contained" onPress={handleSignIn} style={styles.button}>Sign In</Button>
            <Link href="/(auth)/register" asChild>
            <Button mode="text">Dont have an Account? Sign Up</Button>
                </Link>
                </View>

            
    );
}
const styles=StyleSheet.create({
    container:{flex:1,justifyContent:'center',padding:20,backgroundColor:'#fff'},
    title:{fontSize:24,fontWeight:'bold',marginBottom:20,textAlign:'center'},
    input:{marginBottom:15,},
    button:{backgroundColor:'#007AFF',paddingVertical:5,marginTop:10},
    
});