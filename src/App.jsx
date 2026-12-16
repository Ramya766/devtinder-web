import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login.jsx";
import { Provider } from "react-redux";
import apptStore from "./utils/appStore.js";
import Body from "./components/Body.jsx";
import Feed from "./components/Feed.jsx";
import Profile from "./components/Profile.jsx";
import Connections from "./components/Connections.jsx";
import Request from "./components/Request.jsx";

function App() {
  return (
    <>
      <Provider store={apptStore}>
        <BrowserRouter > 
          <Routes>
            <Route path="/" element={<Body />} >
            <Route  index element={<Feed />} />
            <Route path="login" element={<Login />} />
            <Route path="/profile" element={<Profile/>} />
            <Route path="/connections" element={<Connections/>} />
            <Route path="/requests" element={<Request/>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;


