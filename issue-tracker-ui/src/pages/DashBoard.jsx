import { useNavigate } from "react-router-dom";

const Dasboard=()=>{
    const navigate=useNavigate();
    const handleClick=()=>{
        console.log("button clicked");
        navigate('/project');
    }
    return(
        <div>
            <h1>
                DashBoard
            </h1>
            <button onClick={handleClick}>
                click me
            </button>
        </div>
    )
}
export default Dasboard;