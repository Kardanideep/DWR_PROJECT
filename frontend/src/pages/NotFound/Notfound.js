import { Link } from "react-router-dom";
import "./Notfound.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const NotFound = () => {
  return (
    <>
    <Navbar />
    <div className="notfound-container">
      <h1 className="notfound-title">404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for doesn't exist.</p>

      <Link to="/" className="notfound-btn">
        Go Home
      </Link>
    </div>
    <Footer />
    </>
  );
};

export default NotFound;
