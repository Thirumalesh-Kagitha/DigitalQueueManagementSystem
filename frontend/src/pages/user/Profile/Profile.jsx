import { useEffect, useState } from "react";
import { getUserById, updateUser } from "../../../services/userService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const Profile = () => {
    const userId = localStorage.getItem("userId");
    const [form, setForm] = useState({ fullName: "", phone: "" });
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!userId) return;
        getUserById(userId)
            .then((res) => {
                setForm({ fullName: res.data.fullName, phone: res.data.phone || "" });
                setEmail(res.data.email);
            })
            .catch(() => toast.error("Failed to load profile."))
            .finally(() => setLoading(false));
    }, [userId]);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await updateUser(userId, form);
            toast.success("Profile updated successfully!");
        } catch { toast.error("Update failed."); }
        finally { setSaving(false); }
    };

    if (loading) return <div className="loading-wrap">Loading profile...</div>;

    return (
        <div>
            <div className="page-header"><h1>My Profile</h1></div>
            <div className="table-card" style={{ maxWidth: 480 }}>
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                    <img
                        src="https://i.pravatar.cc/100"
                        alt="avatar"
                        style={{ borderRadius: "50%", width: 80, height: 80 }}
                    />
                    <p style={{ color: "#6b7280", fontSize: 13, marginTop: 8 }}>{email}</p>
                </div>
                <form onSubmit={handleSave}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input name="fullName" value={form.fullName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Phone</label>
                        <input name="phone" value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Email (read-only)</label>
                        <input value={email} readOnly style={{ background: "#f9fafb", color: "#9ca3af" }} />
                    </div>
                    <button className="btn btn-blue" type="submit" disabled={saving}
                        style={{ padding: "10px 28px", marginTop: 4 }}>
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Profile;
