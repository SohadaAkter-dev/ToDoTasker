import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css' 
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage" 
import RegistrationPage from "./pages/RegistrationPage" 
import CreateToDoPage from "./pages/CreateToDoPage" 
import CompletedTodoPage from "./pages/CompletedTodoPage" 
import CancelTodoPage from "./pages/CancelTodoPage" 
import NewTodoPage from "./pages/NewTodoPage" 
import ProgressTodoPage from "./pages/ProgressTodoPage" 
import ForgotPasswordPage from "./pages/ForgotPasswordPage" 
import NewPasswordPage from "./pages/NewPasswordPage" 
import OtpVerifyPage from "./pages/OtpVerifyPage" 
import ProfilePage from "./pages/ProfilePage" 
import Page404 from "./pages/Page404" 
import { getAuthToken } from './helper/SessionHelper'

function App() { 
  if(getAuthToken()){
    return(
      <BrowserRouter>
      <Routes> 
        <Route path="/" element={<HomePage></HomePage>}></Route>
        <Route path="/create-todo" element={<CreateToDoPage></CreateToDoPage>}></Route> 
        <Route path="/new-todo" element={<NewTodoPage></NewTodoPage>}></Route> 
        <Route path="/progress-todo" element={<ProgressTodoPage></ProgressTodoPage>}></Route> 
        <Route path="/complete-todo" element={<CompletedTodoPage></CompletedTodoPage>}></Route> 
        <Route path="/cancel-todo" element={<CancelTodoPage></CancelTodoPage>}></Route> 
        <Route path="/profile" element={<ProfilePage></ProfilePage>}></Route> 
        <Route path="/login" element={<Navigate to="/"replace />}></Route> 
        <Route path="*" element={<Page404></Page404>}></Route> 
      </Routes>
      </BrowserRouter> 
    )
  }
  else{
return(
  <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage></LoginPage>}></Route> 
        <Route path="/registration" element={<RegistrationPage></RegistrationPage>}></Route> 
        <Route path="/forgot-password" element={<ForgotPasswordPage></ForgotPasswordPage>}></Route> 
        <Route path="/new-password" element={<NewPasswordPage></NewPasswordPage>}></Route> 
        <Route path="/otp-verify" element={<OtpVerifyPage></OtpVerifyPage>}></Route>  
        <Route path="/" element={<Navigate to="/login"replace />}></Route>
        <Route path="*" element={<Page404></Page404>}></Route> 
      </Routes>
      </BrowserRouter> 
)
  }  
}

export default App
// ApiLink
// https://todo-5uyd.onrender.com/ 
