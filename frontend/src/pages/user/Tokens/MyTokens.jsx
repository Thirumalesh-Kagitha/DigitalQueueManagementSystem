import { useEffect, useState } from "react";
import { getTokensByUser, generateToken } from "../../../services/tokenService";
import { getCenters } from "../../../services/centerService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const MyTokens = () => {
    const [tokens, setTokens] = useState([]);
    const [centers, setCenters] = useState([]);
    const [centerId, setCenterId] = useState("");
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        loadTokens();
        getCenters().then((r) => setCenters(r.data)).catch(() => {});
    }, []);

    const loadTokens = async () => {
        try {
            const res = await getTokensByUser(userId);
            setTokens(res.data);
        } catch { toast.error("Failed to load tokens."); }
        finally { setLoading(false); }
    };

    const handleGenerate = async () => {
        if (!centerId) { toast.warn("Please select a center."); return; }
        try {
            await generateToken(userId, centerId);
            toast.success("Token generated!");
            loadTokens();
        } catch { toast.error("Token generation failed."); }
    };

    if (loading) return <div className="loading-wrap">Loading tokens...</div>;

    const active = tokens.find((t) => t.status === "WAITING" || t.status === "CALLED");

    return (
        <div>
            <div className="page-header"><h1>My Tokens</h1></div>

            {active && (
                <div className="token-card" style={{ marginBottom: 28 }}>
                    <div className="token-label">Your Active Token</div>
                    <div className="token-number">#{active.tokenNumber}</div>
                    <div className="token-info">
                        <div>{active.center?.centerName}</div>
                        <div style={{ marginTop: 6 }}>
                            <span className={`badge badge-${active.status?.toLowerCase()}`}>{active.status}</span>
                        </div>
                        <div style={{ marginTop: 8, opacity: 0.8 }}>Queue Position: {active.queuePosition}</div>
                    </div>
                </div>
            )}

            <div className="table-card" style={{ maxWidth: 460, marginBottom: 28 }}>
                <h2>Generate New Token</h2>
                <div className="form-group">
                    <label>Select Center</label>
                    <select value={centerId} onChange={(e) => setCenterId(e.target.value)}>
                        <option value="">-- Choose center --</option>
                        {centers.map((c) => <option key={c.id} value={c.id}>{c.centerName}</option>)}
                    </select>
                </div>
                <button className="btn btn-blue" onClick={handleGenerate}
                    style={{ padding: "10px 24px", marginTop: 4 }}>Generate Token</button>
            </div>

            <div className="table-card">
                <h2>Token History</h2>
                <table>
                    <thead><tr>
                        <th>Token #</th><th>Center</th><th>Date</th><th>Status</th>
                    </tr></thead>
                    <tbody>
                        {tokens.map((t) => (
                            <tr key={t.id}>
                                <td><strong>#{t.tokenNumber}</strong></td>
                                <td>{t.center?.centerName}</td>
                                <td>{t.tokenDate}</td>
                                <td><span className={`badge badge-${t.status?.toLowerCase()}`}>{t.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {tokens.length === 0 && <div className="empty-state"><div className="empty-icon">🎫</div>No tokens yet.</div>}
            </div>
        </div>
    );
};

export default MyTokens;