import axios from "axios";
import { toast } from "react-toastify";
import { getAuthToken, logout, setAuthToken, setEmail, setOTP, setUserDetails } from "../helper/SessionHelper";
import { store } from "../redux/store/store";
import { setProfile } from "../redux/slices/profileSlice";
import {createNewTodo,createProgressTodo,createCompleteTodo, createcancelTodo} from "../redux/slices/todoSlice";
import TodoSummerySlice, { addAllTodos } from "../redux/slices/TodoSummerySlice";
const baseURL = "https://todo-5uyd.onrender.com/api/v1";

const token = {headers:{token:getAuthToken()}}

// registration api call start 
export function RegistrationRequest(firstName, lastName, email, password, profilePicture) {
    // Check if any required fields are missing before making the request
    if (!firstName || !lastName || !email || !password) {
        toast.error("All fields are required");
        return false;
    }

    // If any field is missing, return early without making the API request
    let url = `${baseURL}/registration`;
    
    let body = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password,
        profilePicture: profilePicture 
        // || "https://cdn.vectorstock.com/i/500p/08/19/gray-photo-placeholder-icon-design-ui-vector-35850819.jpg"  // Default profile picture if none is provided
    };

return axios.post(url, body)
.then(response => {
    if (response.status === 200) {
        if (response.data.status === "fail") {
          // Handle specific errors, like email already exists
            if (response.data.data.email === 1) {
                toast.error("Email already exists");
                return false;
            }
            // Handle other fail statuses if necessary
            toast.error("Registration failed");
            return false;
        } else {
            // Successful registration
            toast.success("Registration Successful");
            return true;
        }
    } else {
        // If status is not 200, handle it here
        toast.error("Something went wrong during registration");
        return false;
    }
})
.catch((error) => {
    // Catch any network or server errors
    console.error("Registration failed:", error);
    toast.error("Something went wrong. Please try again later.");
    return false;
});
}
// registration api call end

// login api call start
export function LoginRequest( email,password){
    let url = `${baseURL}/login`

    let postBody = { 
        email : email,
        password : password, 
    }
    return axios.post(url,postBody)
    .then((response) =>{
        if(response.status === 200){
          if(response.data.status === "fail"){
           if(response.data.data === "user not found"){
             return {error: "user not found"}
           }
           else if(response.data.data === "invalid password"){
             return {error: "invalid password"}
           }
           else{
            // return
            // {error:"something went wrong"}
            return false
           }
          }
          else{ 
            setAuthToken(response.data.token)
            setUserDetails(response.data.data)
            return true 
          }
        }
        else{
            // toast.error("something went wrong")
            return false
        }
    })
    .catch((error) =>{
        // toast.error("something went wrong")
        return false
    })
}
// login api call end

// email verify start
export function verifyEmailRequest(email){
  const url = `${baseURL}/email-verify/${email}`
  return axios.get(url)
  .then((response)=>{
    if(response.status===200){
      if(response.data.status==="fail"){
        toast.error("User not found")
        return false
      }
      else{
        toast.success("OTP sent successfully")
        setEmail(email)
        return true
      }
    }
    else{
      toast.error("something went wrong")
    }
  })
  .catch((error) => { 
    toast.error("Something went wrong. Please try again later.");
    return false;
});
}
// email verify end

// otp verify start
export function OTPverifyRequest(email,otp){
  const url = `${baseURL}/otp-verify/${email}/${otp}`
  return axios.get(url)
  .then((response)=>{
    if(response.status===200){
      if(response.data.status==="fail"){
        toast.error("Wrong OTP")
        return false
      }
      else{
        toast.success("OTP verified seccessfully")
        setOTP(otp)
        return true
      }
    }
    else{
      toast.error("something went wrong")
    }
  })
  .catch((error) => { 
    toast.error("Something went wrong. Please try again later."); 
});
}
// otp verify end

// reset password start
export function resetPasswordRequest(email,otp,password){
  const url = `${baseURL}/reset-password`
  let postBody ={
    email:email,
    otp:otp,
    password:password
  }
  return axios.post(url,postBody)
  .then((response)=>{
    if(response.status===200){
      return true
    }
  })
  .catch((error)=>{
    toast.error("something went wrong")
  })
}
// reset password end

// profile details start
export function getProfileDetails(){
  let url = `${baseURL}/user-profile-details`
  let postBody ={ 
  }
  return axios.get(url,token)
  .then((response)=>{
    if(response.status===200){
      store.dispatch(setProfile(response.data.data))
      return true
    }
  })
  .catch((error)=>{
    if(error.response && error.response.status===401){
    toast.error("Unauthorized")
    logout()
  }
  else{
      toast.error("Unauthorized")

    }
  })
}
// profile details end

// profile update start
export function getProfileUpate(email,password,firstName,lastName,profilePicture){
  const url = `${baseURL}/user-profile-update`
  let postBody ={
    email:email, 
    password:password,
    firstName:firstName,
    lastName:lastName,
    profilePicture:profilePicture
  }
  let userDetails ={
    email:email,  
    firstName:firstName,
    lastName:lastName,
    photo:profilePicture
  }
  return axios.post(url,postBody,token)
  .then((response)=>{
    if(response.status===200){
      setUserDetails(userDetails)
      return true
    }
    else{
      toast.error("something went wrong")
      return false
    }
  })
  .catch((error)=>{
    if(error.response && error.response.status===401){
    toast.error("Unauthorized") 
    logout()
  }
  else{
      toast.error("something went wrong")

    }
  })
}
// profile update end

// create todo start
export function createTodo(title,description){
  const url = `${baseURL}/create-todo`
  let postBody ={
    title:title, 
    description:description,
    status:"new"
  } 
  return axios.post(url,postBody,token)
  .then((response)=>{
    if(response.status===200){
      toast.success("Todo created succesfully")
      return true    
    }
    else{
      toast.error("something went wrong")
      return false
    }

  })
  .catch((error)=>{
    if(error.response && error.response.status===401){
    toast.error("Unauthorized") 
    logout()
  }
  else{
      toast.error("something went wrong")

    }
  })
}
// create todo end

// todo list by status start
export function todoListByStatus(status){
  const url = `${baseURL}/todo-list-by-status/${status}` 
  return axios.get(url,token)
  .then((response)=>{
    if(response.status===200){
       if(status==="new"){
         store.dispatch(createNewTodo(response.data.data))
       }   
       else if(status==="progress"){
        store.dispatch(createProgressTodo(response.data.data))
       }   
       else if(status==="completed"){
        store.dispatch(createCompleteTodo(response.data.data))
       }   
       else if(status==="canceled"){
         store.dispatch(createcancelTodo(response.data.data))
       }   
       return true
    }
    else{
      toast.error("something went wrong")
      return false
    }

  })
  .catch((error)=>{
    if(error.response && error.response.status===401){
      toast.error("Unauthorized") 
      logout()
    }
    else{
      toast.error("something went wrong")
      
    }
  })
} 
// todo list by status end

// delete todo start
export function deleteTodo(id){
  const url = `${baseURL}/todo-delete-status/${id}` 
  return axios.get(url,token)
  .then((response)=>{
    if(response.status===200){
      toast.success("Todo deletes succesfully")
      return true    
    }
    else{
      toast.error("something went wrong")
      return false
    }

  })
  .catch((error)=>{
    if(error.response && error.response.status===401){
    toast.error("Unauthorized") 
    logout()
  }
  else{
      toast.error("something went wrong")

    }
  })
}
// delete todo end

// update todo start
export function updateTodo(id,status){
  const url = `${baseURL}/todo-update-status/${id}/${status}` 
  return axios.get(url,token)
  .then((response)=>{
    if(response.status===200){
      toast.success("Todo updated succesfully")
      return true    
    }
    else{
      toast.error("something went wrong")
      return false
    }

  })
  .catch((error)=>{
    if(error.response && error.response.status===401){
    toast.error("Unauthorized") 
    logout()
  }
  else{
      toast.error("something went wrong")

    }
  })
}
// update todo end

// all todos start
export function getAllTodos(){
  const url = `${baseURL}/todo-count-by-status` 
  return axios.get(url,token)
  .then((response)=>{
    if(response.status===200){ 
      store.dispatch(addAllTodos(response.data.data))
      return true    
    }
    else{
      toast.error("something went wrong")
      return false
    }

  })
  .catch((error)=>{
    if(error.response && error.response.status===401){
    toast.error("Unauthorized") 
    logout()
  }
  else{
      toast.error("something went wrong")

    }
  })
}
// all todos end