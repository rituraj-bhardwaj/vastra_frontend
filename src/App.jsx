// import Navbar from "./Layouts/Navbar.jsx";
// import Footer from "./Layouts/Footer.jsx";
// import Signup from "./Pages/signUp.jsx";
// import Login from "./Pages/logIn.jsx";

// export default function App() {
//   // const { toast } = useTrialRoom();

//   return (
//     <>
//       {/* <Navbar />
//       <Signup />
//       <Login />
//       <h1>Welcome to Vastra Official</h1>
//       <Footer /> */}

//       <Router>
//         <Navbar />
//         <Routes>
//           {/* <Route path="/home" element={<Appointment />} /> */}
//           <Route path="/" element={<Login />} />
//           <Route path="/about" element={<Signup />} />
//         </Routes>
//         <Footer />
//         {/* <ToastContainer position="top-center" /> */}
//       </Router>
//     </>
//   );
// }

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Layouts/Navbar.jsx";
import Footer from "./Layouts/Footer.jsx";
import Signup from "./Pages/signUp.jsx";
import Login from "./Pages/logIn.jsx";
import Home from "./Pages/Home.jsx";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      <Footer />
    </Router>
  );
}
