import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Watch from "./pages/Watch";
import Upload from "./pages/Upload";
import Subscriptions from "./pages/Subscriptions";
import Channel from "./pages/Channel";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/watch/:id" element={<Watch />} />
                <Route path="/upload" element={<ProtectedRoute> <Upload /> </ProtectedRoute>}/>
                <Route path="/subscriptions" element={ <ProtectedRoute> <Subscriptions /> </ProtectedRoute>}/>
                <Route path="/channel/:id" element={<Channel />}/>
            </Routes>
        </>
    );
}

export default App;