import { useEffect, useState } from "react";
import { getQueues, callNextToken, pauseQueue, resumeQueue } from "../../../services/queueService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const CurrentQueue = () => {
    const [queues, setQueues] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadQueues(); }, []);

    const loadQueues = async () => {
        try {
            const res = await getQueues();
            setQueues(res.data);
        } catch { toast.error("Failed to load queues."); }
        finally { setLoading(false); }
    };

    const handleNext = async (id) => {
        await callNextToken(id);
        toast.success("Next token called!");
        loadQueues();
    };

    const handlePause = async (id) => {
        await pauseQueue(id);
        toast.info("Queue paused.");
        loadQueues();
    };

    const handleResume = async (id) => {
        await resumeQueue(id);
        toast.success("Queue resumed.");
        loadQueues();
    };

    if (loading) return <div className="loading-wrap">Loading queues...</div>;

    return (
        <div>
            <div className="page-header"><h1>Current Queue</h1></div>
            {queues.length === 0 ? (
                <div className="empty-state"><div className="empty-icon">🎫</div>No active queues.</div>
            ) : (
                queues.map((q) => (
                    <div className="table-card" key={q.id} style={{ marginBottom: 20 }}>
                        <h2>{q.queueName} — <span className={`badge badge-${q.status?.toLowerCase()}`}>{q.status}</span></h2>
                        <p style={{ color: "#6b7280", fontSize: 14 }}>Now serving token: <strong>{q.currentToken}</strong></p>
                        <div className="queue-actions">
                            <button className="btn btn-blue" onClick={() => handleNext(q.id)}>▶ Call Next</button>
                            {q.status === "ACTIVE"
                                ? <button className="btn btn-orange" onClick={() => handlePause(q.id)}>⏸ Pause</button>
                                : <button className="btn btn-green" onClick={() => handleResume(q.id)}>▶ Resume</button>
                            }
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default CurrentQueue;