import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Dashbord from "./components/Dashbord";
import Home from "./components/Home";
import Employee from "./components/Employee";
import Category from "./components/Category";
import Profile from "./components/Profile";
import AddCategory from "./components/AddCategory";
import AddEmployee from "./components/AddEmployee";
import EditEmployee from "./components/EditEmployee";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default route */}
        <Route path="/" element={<Navigate to="/adminLogin" />} />

        <Route path="/adminLogin" element={<Login />} />

        <Route path="/dashbord" element={<Dashbord />}>

          <Route path="" element={<Home />} />
          <Route path="/dashbord/employee" element={<Employee />} />
          <Route path="/dashbord/category" element={<Category />} />
          <Route path="/dashbord/profile" element={<Profile />} />
          <Route path="/dashbord/add_category" element={<AddCategory />} />
          <Route path="/dashbord/add_employee" element={<AddEmployee />} />
          <Route path="/dashbord/edit_employee/:id" element={<EditEmployee />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;