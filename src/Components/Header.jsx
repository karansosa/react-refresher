import { NavLink } from "react-router-dom";

export default function Header() {
    return (
        <header className="bg-blue-600 text-white p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">Hooks Refresh App</h1>
                <nav className="space-x-4"> 
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "underline" : "hover:underline"
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/counter"
                        className={({ isActive }) =>
                            isActive ? "underline" : "hover:underline"
                        }
                    >
                        Counter App
                    </NavLink>

                    <NavLink
                        to="/message"
                        className={({ isActive }) =>
                            isActive ? "underline" : "hover:underline"
                        }
                    >
                        Message Counter
                    </NavLink>

                    <NavLink
                        to="/users"
                        className={({ isActive }) =>
                            isActive ? "underline" : "hover:underline"
                        }
                    >
                        All Users
                    </NavLink>
                </nav>
            </div>
        </header>
    );
}
