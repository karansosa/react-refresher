import Header from "../Components/Header"
import Footer from "../Components/Footer"
import { Link } from "react-router-dom";

const pages = [
    { title: "Counter App", path: "/counter" },
    { title: "Message Counter", path: "/message" },
    { title: "All Users", path: "/users" },
    { title: "Page 4", path: "/page4" },
    { title: "Page 5", path: "/page5" },
    { title: "Page 6", path: "/page6" },
];

const Home = () => {
    return (
        <>
            <Header />
            <main className="container mx-auto p-5 flex-grow">
                <h1 className="text-2xl font-bold mb-6 text-center">Welcome to Hooks Refresh App</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {pages.map((page, index) => (
                        <Link
                            to={page.path}
                            key={index}
                            className="bg-white shadow-md rounded-lg p-6 text-center hover:bg-blue-100 transition"
                        >
                            <h2 className="text-xl font-semibold">{page.title}</h2>
                        </Link>
                    ))}
                </div>
            </main>

            <Footer />
        </>
    );
};

export default Home;
