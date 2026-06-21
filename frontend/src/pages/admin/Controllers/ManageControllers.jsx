import { useEffect, useState } from "react";
import { getControllers, createController, deleteController } from "../../../services/collectorService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const EMPTY = { fullName: "", email: "", password: "", phone: "", role: "CONTROLLER" };

const ManageControllers = () => {
    const [controllers, setControllers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [search, setSearch] = useState("");

    useEffect(() => { loadControllers(); }, []);

    const loadControllers = async () => {
        const res = await getControllers();
        setControllers(res.data);
    };

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await createController(form);
            toast.success("Controller created!");
            setShowModal(false);
            setForm(EMPTY);
            loadControllers();
        } catch { toast.error("Failed to create controller."); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this controller?")) return;
        await deleteController(id);
        toast.success("Controller deleted.");
        loadControllers();
    };

    const filtered = controllers.filter((c) =>
        c.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        c.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="page-header">
                <h1>Manage Controllers</h1>
                <button className="btn btn-blue" onClick={() => setShowModal(true)}>+ Add Controller</button>
            </div>
            <div className="table-card">
                <div className="search-bar">
                    <input placeholder="Search controllers..." value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                </div>
                <table>
                    <thead><tr>
                        <th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th>
                    </tr></thead>
                    <tbody>
                        {filtered.map((c, i) => (
                            <tr key={c.id}>
                                <td>{i + 1}</td>
                                <td>{c.fullName}</td>
                                <td>{c.email}</td>
                                <td>{c.phone}</td>
                                <td>
                                    <button className="btn btn-red" onClick={() => handleDelete(c.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtered.length === 0 && <div className="empty-state"><div className="empty-icon">👤</div>No controllers found.</div>}
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>Add Controller</h2>
                        <form onSubmit={handleCreate}>
                            {[["fullName","Full Name"],["email","Email"],["password","Password"],["phone","Phone"]].map(([name, label]) => (
                                <div className="form-group" key={name}>
                                    <label>{label}</label>
                                    <input type={name === "password" ? "password" : name === "email" ? "email" : "text"}
                                        name={name} value={form[name]} onChange={handleChange} required />
                                </div>
                            ))}
                            <div className="modal-actions">
                                <button type="button" className="btn btn-gray" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-blue">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageControllers;