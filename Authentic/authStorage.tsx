import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY='registered_user';
const SESSION_KEY='user_session';

export const registerUser=async(email,password)=>{
    try{
        const userData=JSON.stringify({email, password});
        await AsyncStorage.setItem(USER_KEY,userData);
        return true;
    }catch(error){
        console.error('Registration error',error);
        return false;
    }
};

export const loginUser=async(email, password)=>{
    try{
        const storedUser=await AsyncStorage.getItem(USER_KEY);
        if(!storedUser) return{success:false,message:'No user found.Please sign up.'};

        const{email:savedEmail,password:savedPassword}=JSON.parse(storedUser);

        if(savedEmail===email && savedPassword===password){
            await AsyncStorage.setItem(SESSION_KEY,'actve');
            return{success:true};
        }
        return{success:false,message:'Invalid email or passward.'};

    }catch(error){
        return{success:false,message:'An error occured during sign-in.'};

    }

};
export const checkSession=async()=>{
    const session=await AsyncStorage.getItem(SESSION_KEY);
    return session==='active';
};
export const logoutUser=async()=> {
    await AsyncStorage.removeItem(SESSION_KEY);
};