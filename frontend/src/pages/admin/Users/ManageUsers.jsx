import { useEffect, useState } from "react";
import { getUsers, deleteUser, updateUser } from "../../../services/userService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [editUser, setEditUser] = useState(null);

    useEffect(() => { loadUsers(); }, []);

    const loadUsers = async () => {
        const res = await getUsers();
        setUsers(res.data);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this user?")) return;
        await deleteUser(id);
        toast.success("User deleted.");
        loadUsers();
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateUser(editUser.id, editUser);
            toast.success("User updated!");
            setEditUser(null);
            loadUsers();
        } catch { toast.error("Update failed."); }
    };

    const filtered = users.filter((u) =>
        u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="page-header"><h1>Manage Users</h1></div>
            <div className="table-card">
                <div className="search-bar">
                    <input placeholder="Search by name or email..." value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                </div>
                <table>
                    <thead><tr>
                        <th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Actions</th>
                    </tr></thead>
                    <tbody>
                        {filtered.map((u, i) => (
                            <tr key={u.id}>
                                <td>{i + 1}</td>
                                <td>{u.fullName}</td>
                                <td>{u.email}</td>
                                <td>{u.phone}</td>
                                <td><span className="badge badge-booked">{u.role?.roleName}</span></td>
                                <td style={{ display: "flex", gap: 6 }}>
                                    <button className="btn btn-blue" onClick={() => setEditUser({ ...u })}>Edit</button>
                                    <button className="btn btn-red" onClick={() => handleDelete(u.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtered.length === 0 && <div className="empty-state"><div className="empty-icon">👥</div>No users found.</div>}
            </div>

            {editUser && (
                <div className="modal-overlay" onClick={() => setEditUser(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>Edit User</h2>
                        <form onSubmit={handleUpdate}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input value={editUser.fullName}
                                    onChange={(e) => setEditUser({ ...editUser, fullName: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input value={editUser.phone || ""}
                                    onChange={(e) => setEditUser({ ...editUser, phone: e.target.value })} />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-gray" onClick={() => setEditUser(null)}>Cancel</button>
                                <button type="submit" className="btn btn-blue">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageUsers;