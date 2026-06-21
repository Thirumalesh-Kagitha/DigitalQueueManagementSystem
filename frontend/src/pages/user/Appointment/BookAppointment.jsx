import { useEffect, useState } from "react";
import { getCenters } from "../../../services/centerService";
import { createAppointment } from "../../../services/appointmentService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const BookAppointment = () => {
    const [centers, setCenters] = useState([]);
    const [form, setForm] = useState({ centerId: "", appointmentDate: "", appointmentTime: "" });
    const [loading, setLoading] = useState(false);

    const userId = localStorage.getItem("userId");

    useEffect(() => {
        getCenters().then((res) => setCenters(res.data)).catch(() => {});
    }, []);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createAppointment({
                user: { id: userId },
                center: { id: form.centerId },
                appointmentDate: form.appointmentDate,
                appointmentTime: form.appointmentTime,
            });
            toast.success("Appointment booked successfully!");
            setForm({ centerId: "", appointmentDate: "", appointmentTime: "" });
        } catch {
            toast.error("Booking failed. Please try again.");
        } finally { setLoading(false); }
    };

    return (
        <div>
            <div className="page-header"><h1>Book Appointment</h1></div>
            <div className="table-card" style={{ maxWidth: 520 }}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Select Center</label>
                        <select name="centerId" value={form.centerId} onChange={handleChange} required>
                            <option value="">-- Choose a center --</option>
                            {centers.map((c) => (
                                <option key={c.id} value={c.id}>{c.centerName} ({c.centerType})</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Appointment Date</label>
                        <input type="date" name="appointmentDate" value={form.appointmentDate}
                            onChange={handleChange} required min={new Date().toISOString().split("T")[0]} />
                    </div>
                    <div className="form-group">
                        <label>Appointment Time</label>
                        <input type="time" name="appointmentTime" value={form.appointmentTime}
                            onChange={handleChange} required />
                    </div>
                    <button className="btn btn-blue" type="submit" disabled={loading}
                        style={{ padding: "11px 28px", fontSize: 14 }}>
                        {loading ? "Booking..." : "Book Appointment"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default BookAppointment;