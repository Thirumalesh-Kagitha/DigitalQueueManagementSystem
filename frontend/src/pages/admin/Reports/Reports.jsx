import { useEffect, useState } from "react";
import { getDailyReport, getWeeklyReport, getMonthlyReport } from "../../../services/reportService";
import "../../../assets/styles/Dashboard.css";

const Reports = () => {
    const [tab, setTab] = useState("daily");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => { loadReport(); }, [tab]);

    const loadReport = async () => {
        setLoading(true);
        try {
            let res;
            if (tab === "daily") res = await getDailyReport();
            else if (tab === "weekly") res = await getWeeklyReport();
            else res = await getMonthlyReport();
            setData(Array.isArray(res.data) ? res.data : [res.data]);
        } catch { setData([]); }
        finally { setLoading(false); }
    };

    const tabStyle = (t) => ({
        padding: "9px 22px", border: "none", borderRadius: 8, cursor: "pointer",
        fontWeight: 600, fontSize: 14,
        background: tab === t ? "#2563eb" : "#e5e7eb",
        color: tab === t ? "#fff" : "#374151",
    });

    return (
        <div>
            <div className="page-header"><h1>Reports</h1></div>
            <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
                {["daily", "weekly", "monthly"].map((t) => (
                    <button key={t} style={tabStyle(t)} onClick={() => setTab(t)}>
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="loading-wrap">Loading report...</div>
            ) : (
                <div className="table-card">
                    <h2>{tab.charAt(0).toUpperCase() + tab.slice(1)} Report</h2>
                    <table>
                        <thead><tr>
                            <th>Date</th>
                            <th>Total Appointments</th>
                            <th>Completed Tokens</th>
                            <th>Cancelled</th>
                            <th>New Users</th>
                            <th>Avg Wait (min)</th>
                        </tr></thead>
                        <tbody>
                            {data?.map((r, i) => (
                                <tr key={i}>
                                    <td>{r.reportDate}</td>
                                    <td>{r.totalAppointments ?? 0}</td>
                                    <td>{r.completedTokens ?? 0}</td>
                                    <td>{r.cancelledAppointments ?? 0}</td>
                                    <td>{r.newUsers ?? 0}</td>
                                    <td>{r.averageWaitTime ?? 0}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {(!data || data.length === 0) && (
                        <div className="empty-state">
                            <div className="empty-icon">📊</div>No report data.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Reports;
