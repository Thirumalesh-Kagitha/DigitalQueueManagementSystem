import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";

const ControllerLayout = () => {
    return (
        <div className="layout">

            <Sidebar role="CONTROLLER" />

            <div className="main-content">

                <Navbar />

                <div className="page-content">
                    <Outlet />
                </div>

            </div>

        </div>
    );
};

export default ControllerLayout;