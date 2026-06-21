import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../../../services/userService";
import { registerUser } from "../../../services/authService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const EMPTY = { fullName: "", email: "", password: "", phone: "" };

const ManageAdmins = () => {
    const [admins, setAdmins] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    useEffect(() => { loadAdmins(); }, []);

    const loadAdmins = async () => {
        try {
            const res = await getUsers();
            setAdmins(res.data.filter((u) => u.role?.roleName === "ADMIN"));
        } catch { toast.error("Failed to load admins."); }
    };

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleCreate = async (e) => {
        e.preventDefault();
        if (form.password.length < 6) { toast.error("Password must be at least 6 characters."); return; }
        setLoading(true);
        try {
            await registerUser({ ...form, role: "ADMIN" });
            toast.success("Admin account created!");
            setShowModal(false);
            setForm(EMPTY);
            loadAdmins();
        } catch (err) {
            toast.error(err.response?.data?.error || "Failed to create admin.");
        } finally { setLoading(false); }
    };

    const handleDelete = async (id) => {
        if (admins.length <= 1) { toast.warn("Cannot delete the last admin."); return; }
        if (!window.confirm("Delete this admin?")) return;
        try {
            await deleteUser(id);
            toast.success("Admin deleted.");
            loadAdmins();
        } catch { toast.error("Delete failed."); }
    };

    const filtered = admins.filter((a) =>
        a.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        a.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="page-header">
                <h1>Manage Admins</h1>
                <button className="btn btn-blue" onClick={() => { setForm(EMPTY); setShowModal(true); }}>
                    + Add Admin
                </button>
            </div>

            <div className="table-card">
                <div className="search-bar">
                    <input placeholder="Search admins..." value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>#</th><th>Full Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((a, i) => (
                            <tr key={a.id}>
                                <td>{i + 1}</td>
                                <td>{a.fullName}</td>
                                <td>{a.email}</td>
                                <td>{a.phone || "—"}</td>
                                <td><span className="badge badge-booked">ADMIN</span></td>
                                <td>
                                    <button className="btn btn-red" onClick={() => handleDelete(a.id)}
                                        disabled={admins.length <= 1}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtered.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-icon">🛡️</div>No admins found.
                    </div>
                )}
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>Create Admin Account</h2>
                        <form onSubmit={handleCreate}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input name="fullName" value={form.fullName} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" name="email" value={form.email} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input name="phone" value={form.phone} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>Password</label>
                                <input type="password" name="password" value={form.password}
                                    placeholder="Min 6 characters" onChange={handleChange} required />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-gray" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-blue" disabled={loading}>
                                    {loading ? "Creating..." : "Create Admin"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageAdmins;
