import { useEffect, useState } from "react";
import axios from "axios";

const UserForm = ({ fetchUsers, editUser, setEditUser }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
      setImage(null);
    }
  }, [editUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    if (image) formData.append("image", image);

    try {
      if (editUser) {
        await axios.put(`http://localhost:5000/api/users/${editUser._id}`, formData);
        alert("User updated successfully!");
        setEditUser(null);
      } else {
        await axios.post("http://localhost:5000/api/users", formData);
        alert("User added successfully!");
      }

      setName("");
      setEmail("");
      setImage(null);
      fetchUsers();
    } catch (error) {
      console.error("Error saving user", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
      <input
        type="text"
        placeholder="Name"
        className="form-control shadow-sm"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        className="form-control shadow-sm"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="file"
        className="form-control shadow-sm"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <div className="d-flex justify-content-between">
        <button type="submit" className="btn btn-primary px-4 shadow-sm">
          {editUser ? "Update User" : "Add User"}
        </button>

        {editUser && (
          <button
            type="button"
            className="btn btn-secondary shadow-sm"
            onClick={() => {
              setEditUser(null);
              setName("");
              setEmail("");
              setImage(null);
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default UserForm;
