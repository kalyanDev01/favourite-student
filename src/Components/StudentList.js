import { useState } from "react";
import { useContext } from "react";
import { context } from "../App";
import "../index.css";

function StudentList() {
  const { studentArr, setStudentArr } = useContext(context);
  const [inp, setInpValue] = useState("");

  function setAsFavourite(ind) {
    let tempArr = studentArr.map(function (item) {
      return Number(item.id) === ind + 1
        ? { ...item, isFavourite: !item.isFavourite }
        : item;
    });
    setStudentArr(tempArr);
  }

  function setInputValue(event) {
    setInpValue(event.target.value);
  }

  function addToStudentList() {
    if (inp !== "") {
      setStudentArr([
        ...studentArr,
        {
          id: String(studentArr.length + 1),
          studentName: inp,
          isFavourite: false,
        },
      ]);
    }
  }

  return (
    <div className="header">
      <h1>Student List</h1>

      <div className="addContainer">
        <input
          type="text"
          onChange={setInputValue}
          value={inp}
          placeholder="Enter student name..."
        />
        <button onClick={addToStudentList} className="addBtn">
          Add
        </button>
      </div>

      <div className="table-container">
        <table>
          {studentArr.map(function (item, ind) {
            return (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.studentName}</td>
                <td>
                  <button
                    className={
                      item.isFavourite
                        ? "favourite-btn disabled"
                        : "favourite-btn"
                    }
                    onClick={() => {
                      setAsFavourite(ind);
                    }}
                  >
                    Favourite
                  </button>
                </td>
              </tr>
            );
          })}
        </table>
      </div>
    </div>
  );
}

export default StudentList;
