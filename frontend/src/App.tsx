import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Welcome from "./pages/Welcome";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Agents from "./pages/Agents";
import AgentProfile from "./pages/AgentProfile";
import Call from "./pages/Call";
import Selection from "./pages/Selection";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Welcome page has no navbar */}
        <Route path="/" element={<Welcome />} />

        {/* Main application pages */}
        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route
          path="/explore"
          element={
            <>
              <Navbar />
              <Explore />
            </>
          }
        />

        <Route
          path="/select"
          element={
            <>
              <Navbar />
              <Selection />
            </>
          }
        />

        <Route
          path="/agents"
          element={
            <>
              <Navbar />
              <Agents />
            </>
          }
        />

        <Route
          path="/agent/:id"
          element={
            <>
              <Navbar />
              <AgentProfile />
            </>
          }
        />

        <Route
          path="/call/:id"
          element={
            <>
              <Navbar />
              <Call />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;