import {useState} from "react";
function LoginEvent (){
    const[username, setUsername] = useState("")
    const[email, setEmail] = useState("")
    const [users, setUsers] = useState([]);

  useEffect(() => {
    const getusers = async () => {
      try {
        const getuser = await get();
        setUsers(getuser);  
      } catch (error) {
        console.log(error);
      }
    };

    getusers();
  }, []);


    const handleLogin = (event) =>{

        event.preventDefault();
        console.log(`Full name: ${username}`)
        console.log(`Email: ${email}`)
    }
  return(
    <div className="cont">
        <div>  
            <h3>Login Form</h3>
            <form action="" onSubmit={handleLogin}>
                <label htmlFor="">Enter full name</label>
                <input type="text" placeholder="full name" onChange={(event) => setUsername(event.target.value)} />
                <label htmlFor="">Enter email</label>
                <input type="text"  placeholder="email" onChange={(change) => setEmail(change.target.value)}/>
                <button>Login</button>
            </form>
        </div>
    </div>
  )
}
export default LoginEvent;