
const get=async(username,password)=>{
    try {
    const response=await fetch("https://jsonplaceholder.typicode.com/users")
    if(username)
   return response.json();
    } catch (error) {
        console.log(error)
    }
 
}
export default get