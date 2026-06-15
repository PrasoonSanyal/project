import {registerUser, loginUser, logoutUser, getCurrentUser} from '../lib/api.js';
import {createBrowserRouter, RouterProvider, } from "react-router-dom"
import Login from '../Components/Login/Login.jsx';
import Signup from '../Components/Sign up/Sign up.jsx';
import {useState,useEffect} from 'react'
import Home from '../Components/Home/Home.jsx';


function App() {
const [user,setUser] = useState(null);
  const [message,setMessage] = useState("");
   useEffect(() => {

    const fetchUser = async () => {

      try {

        const response = await getCurrentUser();

        setUser(response.data);

      } catch (error) {
        console.log(error);
        setUser(null);
      }
    };

    fetchUser();

  }, []);

  // BELOW THIS
  const handleLogin = async (userName, password) => {

    try {

      const response = await loginUser({
        userName,
        password
      });

      setUser(response.data.user);

      setMessage("");

      return response.data.user;

    } catch (error) {

      setMessage(error.message);

      return false;
    }
  }
  const handleSignup = async (formData) => {
    try{
      await registerUser(formData);
      setMessage("");
      return true;
    }catch(error){
      setMessage(error.message);
      return false;
    }
  }
const router = createBrowserRouter([
  {
      path:"/",
      element:(
        <Login
        onLogin={handleLogin}
        message={message}
        />
      )
    },
    {
      path:"/signup",
      element:(
        <Signup 
          onSignup = {handleSignup}
          message = {message}  
        />
      )
    },
    {
      path:"/home",
      element:(
        <Home
          user={user}
        />
      )
    }
])
  return (
    <RouterProvider router={router} />
  );
}
   
export default App;
