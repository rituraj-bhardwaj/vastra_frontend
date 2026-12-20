import Navbar from "./Layouts/Navbar.jsx";
import Footer from "./Layouts/Footer.jsx";
import Signup from "./Pages/signUp.jsx";
import Login from "./Pages/logIn.jsx";

export default function App() {
  // const { toast } = useTrialRoom();

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Navbar />
      {/* Everything should be attatched here only */}
      <Signup />
      <Login />
      <Footer />
    </div>
  );
}
