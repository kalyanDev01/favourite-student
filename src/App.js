import FavouriteList from "./Components/FavouriteList";
import StudentList from "./Components/StudentList";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { createContext } from "react";
import { useState } from "react";
import "./index.css";
const context = createContext();
function App() {
  const [studentArr, setStudentArr] = useState([
    {
      id: "1",
      studentName: "kalyan",
      isFavourite: false,
    },
    {
      id: "2",
      studentName: "Siva",
      isFavourite: false,
    },
    {
      id: "3",
      studentName: "Kumar",
      isFavourite: false,
    },
  ]);
  return (
    <div>
      <context.Provider value={{ studentArr, setStudentArr }}>
        <BrowserRouter>
          <nav>
            <Link to={"home"}>
              <h3>
                Home
              </h3>
            </Link>
            <Link to={"favourite"}>
              <h3>
                Favourite
              </h3>
            </Link>
          </nav>
          <Routes>
            <Route path="/home" element={<StudentList />} />
            <Route path="/favourite" element={<FavouriteList />} />
            <Route path="/" element={<StudentList />} />
          </Routes>
        </BrowserRouter>
      </context.Provider>
    </div>
  );
}

export default App;
export{context};