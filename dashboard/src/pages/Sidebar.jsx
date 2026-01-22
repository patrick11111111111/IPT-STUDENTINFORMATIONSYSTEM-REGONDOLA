import {Link} from "react-router-dom"
import "./Sidebar.css"

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>My App</h2>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/student">Students</Link>
        </li>
      </ul>
    </div>
  )
}


export default Sidebar;