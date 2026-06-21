import { useEffect, useState } from "react";
import { getCenters, createCenter, updateCenter, deleteCenter } from "../../../services/centerService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const DOMAIN_TYPES = [
    "HOSPITAL", "GOVERNMENT_OFFICE", "BANK", "POST_OFFICE", "RAILWAY_STATION",
    "UNIVERSITY", "TEMPLE", "COURT", "MUNICIPALITY", "ELECTRICITY_OFFICE",
    "WATER_AUTHORITY", "SUPERMARKET", "TELECOM_OFFICE", "INSURANCE_OFFICE",
    "REGIONAL_TRANSPORT", "POLICE_STATION", "TAX_OFFICE", "EMPLOYMENT_OFFICE", "CUSTOM"
];

const EMPTY = {
    centerName: "", centerType: "", domainType: "", address: "", city: "",
    state: "", contactNumber: "", description: "", openingTime: "",
    closingTime: "", maxTokensPerDay: "", status: "ACTIVE"
};

const ManageCenters = () => {
    const [centers, setCenters] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => { loadCenters(); }, []);

    const loadCenters = async () => {
        try {
            const res = await getCenters();
            setCenters(res.data);
        } catch { toast.error("Failed to load centers."); }
    };

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const openAdd = () => { setForm(EMPTY); setEditId(null); setShowModal(true); };

    const openEdit = (c) => {
        setForm({
            centerName: c.centerName || "", centerType: c.centerType || "",
            domainType: c.domainType || "", address: c.address || "",
            city: c.city || "", state: c.state || "",
            contactNumber: c.contactNumber || "", description: c.description || "",
            openingTime: c.openingTime || "", closingTime: c.closingTime || "",
            maxTokensPerDay: c.maxTokensPerDay || "", status: c.status || "ACTIVE"
        });
        setEditId(c.id);
        setShowModal(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (editId) { await updateCenter(editId, form); toast.success("Center updated!"); }
            else        { await createCenter(form);        toast.success("Center created!"); }
            setShowModal(false);
            loadCenters();
        } catch { toast.error("Operation failed."); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this center?")) return;
        try {
            await deleteCenter(id);
            toast.success("Center deleted.");
            loadCenters();
        } catch { toast.error("Delete failed."); }
    };

    const filtered = centers.filter((c) =>
        c.centerName?.toLowerCase().includes(search.toLowerCase()) ||
        c.centerType?.toLowerCase().includes(search.toLowerCase()) ||
        c.city?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="page-header">
                <h1>Manage Centers</h1>
                <button className="btn btn-blue" onClick={openAdd}>+ Add Center</button>
            </div>
            <div className="table-card">
                <div className="search-bar">
                    <input placeholder="Search by name, type or city..." value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                </div>
                <table>
                    <thead><tr>
                        <th>#</th><th>Name</th><th>Type</th><th>City</th>
                        <th>Contact</th><th>Max Tokens</th><th>Status</th><th>Actions</th>
                    </tr></thead>
                    <tbody>
                        {filtered.map((c, i) => (
                            <tr key={c.id}>
                                <td>{i + 1}</td>
                                <td>{c.centerName}</td>
                                <td>{c.centerType}</td>
                                <td>{c.city || "—"}</td>
                                <td>{c.contactNumber || "—"}</td>
                                <td>{c.maxTokensPerDay}</td>
                                <td><span className={`badge badge-${c.status?.toLowerCase()}`}>{c.status}</span></td>
                                <td style={{ display: "flex", gap: 6 }}>
                                    <button className="btn btn-blue" onClick={() => openEdit(c)}>Edit</button>
                                    <button className="btn btn-red" onClick={() => handleDelete(c.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtered.length === 0 && <div className="empty-state"><div className="empty-icon">🏢</div>No centers found.</div>}
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" style={{ maxWidth: 560, maxHeight: "85vh", overflowY: "auto" }}
                        onClick={(e) => e.stopPropagation()}>
                        <h2>{editId ? "Edit Center" : "Add Center"}</h2>
                        <form onSubmit={handleSave}>
                            <div className="form-group">
                                <label>Domain Type</label>
                                <select name="domainType" value={form.domainType} onChange={handleChange}>
                                    <option value="">-- Select Domain --</option>
                                    {DOMAIN_TYPES.map((d) => (
                                        <option key={d} value={d}>{d.replace(/_/g, " ")}</option>
                                    ))}
                                </select>
                            </div>
                            {[
                                ["centerName", "Center Name", "text", true],
                                ["centerType", "Center Type / Sub-type", "text", false],
                                ["address",    "Address", "text", true],
                                ["city",       "City", "text", false],
                                ["state",      "State", "text", false],
                                ["contactNumber", "Contact Number", "text", false],
                                ["description",   "Description", "text", false],
                            ].map(([name, label, type, req]) => (
                                <div className="form-group" key={name}>
                                    <label>{label}</label>
                                    <input type={type} name={name} value={form[name]}
                                        onChange={handleChange} required={req} />
                                </div>
                            ))}
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                                <div className="form-group">
                                    <label>Opening Time</label>
                                    <input type="time" name="openingTime" value={form.openingTime} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label>Closing Time</label>
                                    <input type="time" name="closingTime" value={form.closingTime} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Max Tokens / Day</label>
                                <input type="number" name="maxTokensPerDay" value={form.maxTokensPerDay}
                                    onChange={handleChange} required min="1" />
                            </div>
                            <div className="form-group">
                                <label>Status</label>
                                <select name="status" value={form.status} onChange={handleChange}>
                                    <option value="ACTIVE">ACTIVE</option>
                                    <option value="INACTIVE">INACTIVE</option>
                                </select>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-gray" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-blue">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageCenters;
