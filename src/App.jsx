import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import About from "./pages/About";
import NLogin from "./pages/NLogin";
import Dashboard from "./pages/Dashboard";
import PeerVideoCall from "./Components/PeerVideoCall";
import MessageSystem from "./Components/MessageSystem";
import Calls from "./Components/Calls";
import ActiveCall from "./Components/ActiveCall";
import CallRoom from "./Components/CallRoom";
import LawyerProfile from "./pages/LawyerProfile";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<NLogin />} />
        <Route path="/about" element={<About />} />

        {/* Dashboard (lawyers, assigned lawyer, profile modal, etc.) */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/lawyer/:id" element={<LawyerProfile />} />


        {/* Communication Pages */}
        <Route
          path="/dashboard/chat"
          element={
            <div className="flex justify-center">
              <MessageSystem />
            </div>
          }
        />
        <Route path="/dashboard/calls" element={<Calls />} />
        <Route path="/dashboard/call/active" element={<ActiveCall />} />

        {/* Video/Call rooms */}
        <Route path="/call/:room" element={<CallRoom />} />
        <Route path="/video-call" element={<PeerVideoCall />} />
        <Route path="/video-call/:roomId/:role" element={<PeerVideoCall />} />
        
      </Routes>
    </Router>
  );
}

export default App;
