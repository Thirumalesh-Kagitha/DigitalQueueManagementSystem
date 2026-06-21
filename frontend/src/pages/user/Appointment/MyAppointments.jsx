import { useEffect, useState } from "react";
import { getAppointmentsByUser, cancelAppointment } from "../../../services/appointmentService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem("userId");

    useEffect(() => { loadAppointments(); }, []);

    const loadAppointments = async () => {
        try {
            const res = await getAppointmentsByUser(userId);
            setAppointments(res.data);
        } catch { toast.error("Failed to load appointments."); }
        finally { setLoading(false); }
    };

    const handleCancel = async (id) => {
        if (!window.confirm("Cancel this appointment?")) return;
        await cancelAppointment(id);
        toast.success("Appointment cancelled.");
        loadAppointments();
    };

    if (loading) return <div className="loading-wrap">Loading appointments...</div>;

    return (
        <div>
            <div className="page-header"><h1>My Appointments</h1></div>
            <div className="table-card">
                <table>
                    <thead><tr>
                        <th>#</th><th>Center</th><th>Date</th><th>Time</th><th>Status</th><th>Action</th>
                    </tr></thead>
                    <tbody>
                        {appointments.map((a, i) => (
                            <tr key={a.id}>
                                <td>{i + 1}</td>
                                <td>{a.center?.centerName}</td>
                                <td>{a.appointmentDate}</td>
                                <td>{a.appointmentTime}</td>
                                <td><span className={`badge badge-${a.status?.toLowerCase()}`}>{a.status}</span></td>
                                <td>
                                    {a.status === "BOOKED" && (
                                        <button className="btn btn-red" onClick={() => handleCancel(a.id)}>Cancel</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {appointments.length === 0 && <div className="empty-state"><div className="empty-icon">📅</div>No appointments yet.</div>}
            </div>
        </div>
    );
};

export default MyAppointments;