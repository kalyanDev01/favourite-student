import { useContext } from "react";
import { context } from "../App";
function FavouriteList(){
    const { studentArr, setStudentArr }=useContext(context);
    // console.log(studentArr)
    function unfavouriteStudent(id) {
      const updatedArr = studentArr.map((item) =>
        item.id === id ? { ...item, isFavourite: false } : item,
      );
      setStudentArr(updatedArr);
    }
    return (
      <div className="header">
        <h1>Favourite List</h1>
        <table>
          {studentArr
            .filter((item) => item.isFavourite)
            .map((item, ind) => (
              <tr key={item.id}>
                <td>{ind + 1}</td>
                <td>{item.studentName}</td>
                <td>
                  <button
                    onClick={() => unfavouriteStudent(item.id)}
                    className={"favourite-btn1"}
                  >
                    Unfavourite
                  </button>
                </td>
              </tr>
            ))}
        </table>
      </div>
    );

}
export default FavouriteList;