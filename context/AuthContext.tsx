import React, { createContext, useContext, useState } from "react";
 
const AuthContext=createContext({});

export const AuthProvider=({children})=>{
    const[user,setUser]=useState(null);

    const login=(email ,password)=>{

        if(email && password){
            setUser({email,token:'mock-jwt-token'});
            return true;
        }
        return false;
    };
    const signup=(email,password)=>{
        if(email && password){
            setUser({email,token:'mock-jwt-token'});
            return true;
        }
        return false;
    };
    const logout=()=>setUser(null);

    return(
        <AuthContext.Provider value={{user,login,logout,signup}}>

            {children}
        </AuthContext.Provider>
    );
};
export const useAuth=()=>useContext(AuthContext);