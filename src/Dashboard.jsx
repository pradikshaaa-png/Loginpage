import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    function handleLogout() {

        navigate("/");

    }

    return (

        <div className="dashboard">

            <div className="dashboard-content">

                <h1>
                    WELCOME TO PRADS<span>FITNESS</span>
                </h1>

                <p>
                    Strong body. Strong mind. Healthy life.
                </p>

                <button onClick={handleLogout}>
                    LOGOUT
                </button>

            </div>

        </div>

    );

}

export default Dashboard;