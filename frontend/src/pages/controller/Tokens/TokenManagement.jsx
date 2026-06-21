import { useEffect, useState } from "react";
import { getTokens, callNextToken, skipToken, completeToken } from "../../../services/tokenService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const TokenManagement = () => {
    const [tokens, setTokens] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadTokens(); }, []);

    const loadTokens = async () => {
        try {
            const res = await getTokens();
            setTokens(res.data.filter((t) => t.status === "WAITING" || t.status === "CALLED"));
        } catch { toast.error("Failed to load tokens."); }
        finally { setLoading(false); }
    };

    const handle = async (action, id, label) => {
        try {
            await action(id);
            toast.success(`Token ${label}!`);
            loadTokens();
        } catch { toast.error("Action failed."); }
    };

    if (loading) return <div className="loading-wrap">Loading tokens...</div>;

    return (
        <div>
            <div className="page-header"><h1>Token Management</h1></div>
            <div className="table-card">
                <table>
                    <thead><tr>
                        <th>Token #</th><th>User</th><th>Center</th><th>Date</th><th>Status</th><th>Actions</th>
                    </tr></thead>
                    <tbody>
                        {tokens.map((t) => (
                            <tr key={t.id}>
                                <td><strong>#{t.tokenNumber}</strong></td>
                                <td>{t.user?.fullName}</td>
                                <td>{t.center?.centerName}</td>
                                <td>{t.tokenDate}</td>
                                <td><span className={`badge badge-${t.status?.toLowerCase()}`}>{t.status}</span></td>
                                <td style={{ display: "flex", gap: 6 }}>
                                    <button className="btn btn-blue" onClick={() => handle(callNextToken, t.id, "Called")}>Call</button>
                                    <button className="btn btn-orange" onClick={() => handle(skipToken, t.id, "Skipped")}>Skip</button>
                                    <button className="btn btn-green" onClick={() => handle(completeToken, t.id, "Completed")}>Complete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {tokens.length === 0 && <div className="empty-state"><div className="empty-icon">🎫</div>No pending tokens.</div>}
            </div>
        </div>
    );
};

export default TokenManagement;