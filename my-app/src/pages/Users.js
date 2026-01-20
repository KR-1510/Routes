import { useParams } from "react-router";
const Users=()=>{
    let param=useParams();
    return(
        <>
        <h1>Users</h1>
        <div>UserId:{param.id}</div>
        </>
    )
}
export default Users;