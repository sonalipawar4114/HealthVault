import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { useLogout } from "../hooks/useLogout";
import { useAuthContext } from "../hooks/useAuthContext";
import { Button } from "react-bootstrap";
import { FiLogOut, FiLogIn } from 'react-icons/fi'
import { MdDashboard } from 'react-icons/md'
import { BsLayoutTextSidebarReverse } from "react-icons/bs";
import { HiUserAdd } from "react-icons/hi";

const Navbar = (props) => {
	const { logout } = useLogout();
	const { user } = useAuthContext();

	const handleClick = () => {
		logout();
	};

	return (
		<>
			<div className="nav-container">
			<Link to="/">
					<div className="logo-container">
						<img src="https://ik.imagekit.io/xbr5cawpk/HealthVault" className="logo" alt="website logo" />
					</div>
				</Link>
				<div className="heading">HealthVault</div>
				<div className="navbar-buttons">


					<div>
						
						{props.buttons && !user && (
							<>
								<div className="d-flex justify-content-center align-items-center gap-2 navbar-button-container">
									<Link to={"/login"}>
										<Button variant="light" id="login-button">
											<span>Login</span> <FiLogIn />
										</Button>
									</Link>
									<Link to={"/register"}>
										<Button variant="light" id="register-button">
											<span>Register</span> <HiUserAdd />
										</Button>
									</Link>
								</div>
							</>
						)}
				

						{props.buttons && user && (
							<>
							
							<div className="d-flex justify-content-center align-items-center gap-2 navbar-button-container">
								{props.LogButton && <Link to='/logs'><Button variant="light"><BsLayoutTextSidebarReverse/></Button></Link>}
								<Link to={'/dashboard'} className="navbar-buttons" > <Button variant="light" className="navbar-buttons" id="to-dashboard"><span>Dashboard</span>  <MdDashboard /></Button></Link>
								<div>
								<Button variant="light" className="navbar-buttons" id="to-logout" onClick={handleClick}><span>Log out</span>  <FiLogOut /></Button>
								</div>
								</div>
							</>
						)
						}
						
					</div>
				</div>
			</div>
		</>
	);
};
export default Navbar;