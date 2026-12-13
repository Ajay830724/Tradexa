import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "./WatchList/Context";

export default function Login() {

    const navigate = useNavigate(); 
    const [formData, setFormData] = useState({ username: "", password: "" });
    const [message, setMessage] = useState("");

    const {setIsLoggedIn} =useContext(AuthContext)

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            console.log(formData);
            const response = await axios.post( "https://tradexa1.onrender.com/loginUser", formData, { withCredentials: true } );
            console.log(response.data);

            // Navigate after successful login
            if(response.status==200){
                setIsLoggedIn(true)
                navigate("/");
            }

        } catch (error) {
            console.log(error.response?.data?.message)
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Login</h2>

                <input
                    type="username"
                    name="username"
                    placeholder="Enter username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Login</button>

                {message && <p>{message}</p>}
            </form>
        </div>
    );
}