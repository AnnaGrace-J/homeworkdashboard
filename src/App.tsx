import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import MyDrive from "./pages/MyDrive";
import Home from "./pages/home";
import Computers from "./pages/Computers";
import SharedWithMe from "./pages/SharedWithMe";
import Recent from "./pages/Recent";
import Starred from "./pages/Starred";
import Spam from "./pages/Spam";
import Trash from "./pages/Trash";
import Storage from "./pages/Storage";
import Navbar from "./components/Navbar";
import GetMoreStorage from "./pages/GetMoreStorageGetMoreStorage";

function App() {
  return (
    <>

    <Navbar/>
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1 p-4">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/myDrive" element={<MyDrive />} />
          <Route path="/computers" element={<Computers />} />
          <Route path="/sharedWithMe" element={<SharedWithMe />}/>
          <Route path="/recent" element={<Recent />}/>
          <Route path="starred/" element={<Starred />}/>
          <Route path="/spam" element={<Spam />}/>
          <Route path="/trash" element={<Trash />}/>
          <Route path="/storage" element={<Storage />}/>
          <Route path="/getMoreStorage" element={<GetMoreStorage />}/>
        </Routes>
      </div>
    </div>


    </>
  );
}

export default App;
