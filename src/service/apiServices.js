import axios from "axios"

// Get user details function

export const getUserDetailsFunc= async()=>{
    try{
       const dbResponse= await axios.get("http://localhost:3003/");
       console.log(dbResponse.data.usersData);
       return (dbResponse.data.usersData)
    }
    catch(e){
        console.log("Error while calling get func in service");
        throw e
    }
}

 export const addUserDetailsFunc= async(email)=>{
    
    try{
       const dbResponse= await axios.post("http://localhost:3003/generateOtp",{email});
       return dbResponse
    }
    catch(e){
        console.log("Error while calling post func in service");
        throw e
    }
}


