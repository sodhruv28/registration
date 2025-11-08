import { useEffect, useState } from "react";
import axios from "axios";
import UserForm from "../pages/UserForm";
import "bootstrap/dist/css/bootstrap.min.css";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [editUser, setEditUser] = useState(null); // 👈 Track user being edited

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user", error);
    }
  };

const handleSearch = async () => {
  try {
    if (search.trim() === "") {
      fetchUsers();
    } else {
      const res = await axios.get(
        `http://localhost:5000/api/users/search?query=${search}`
      );
      setUsers(res.data);
    }
  } catch (error) {
    console.error("Error searching user", error);
  }
};


  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container py-5">
      {/* Title */}
      <h2 className="text-center fw-bold mb-4 text-primary">
        👥 User Management
      </h2>

      {/* User Form */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-body">
          <UserForm
            fetchUsers={fetchUsers}
            editUser={editUser}        // 👈 pass selected user
            setEditUser={setEditUser}  // 👈 reset after update
          />
        </div>
      </div>

      {/* Search Bar */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-6 d-flex gap-2">
          <input
            type="text"
            placeholder="🔍 Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control shadow-sm"
          />
          <button
            onClick={handleSearch}
            className="btn btn-primary px-4 shadow-sm"
          >
            Search
          </button>
        </div>
      </div>

      {/* User Table */}
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table align-middle table-hover">
              <thead className="table-primary">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center text-muted py-4">
                      No users found 😕
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user._id}>
                      <td>
                        {user.image ? (
                          <img
                            src={`http://localhost:5000/${user.image}`}
                            alt={user.name}
                            className="rounded-circle border"
                            width="50"
                            height="50"
                          />
                        ) : (
                          <div
                            className="bg-light rounded-circle d-flex justify-content-center align-items-center border text-muted"
                            style={{ width: "50px", height: "50px" }}
                          >
                            👤
                          </div>
                        )}
                      </td>
                      <td className="fw-semibold">{user.name}</td>
                      <td>{user.email}</td>
                      <td className="text-center">
                        <button
                          onClick={() => setEditUser(user)} // 👈 set user for editing
                          className="btn btn-sm btn-warning me-2 shadow-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user._id)}
                          className="btn btn-sm btn-danger shadow-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserList;
