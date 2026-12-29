import { useState } from "react";
import { createDonation, getTotalDonations, getProjects, type Project } from "../services/api";

const Donate = () => {
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [projectId, setProjectId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [totalDonations, setTotalDonations] = useState<number | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);

  // Fetch total donations and projects on mount
  useState(() => {
    getTotalDonations()
      .then((data) => setTotalDonations(data.total))
      .catch((err) => console.error("Failed to fetch total:", err));
    
    getProjects("active")
      .then((data) => setProjects(data))
      .catch((err) => console.error("Failed to fetch projects:", err));
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      await createDonation({
        donorName,
        donorEmail,
        amount: parseFloat(amount),
        projectId: projectId || undefined,
        paymentMethod,
        message: message || undefined,
      });
      setSuccess(true);
      // Reset form
      setDonorName("");
      setDonorEmail("");
      setAmount("");
      setProjectId("");
      setMessage("");
    } catch (err) {
      setError("Donation failed. Please try again.");
      console.error("Donation error:", err);        
    } finally {
      setLoading(false);
    }

    
  };

  return (
    <section className="donate">
    <div style={{ padding: "40px", maxWidth: 600, margin: "0 auto"}}>
      <h1 style={{ marginBottom: "8px" }}>Make a Donation</h1>
      <p style={{ marginBottom: "32px", color: "#666" }}>
        Your generosity helps us continue our mission of caring for those in need.
      </p>

      {totalDonations !== null && (
        <div style={{ background: "#e8f5e9", padding: "16px", borderRadius: "8px", marginBottom: "24px" }}>
          <strong>Total Raised:</strong> ${totalDonations.toLocaleString()}
        </div>
      )}

      {success && (
        <div style={{ color: "green", marginBottom: "16px", padding: "12px", background: "#e8f5e9", borderRadius: "6px" }}>
          Thank you for your donation! Your generosity makes a difference.
        </div>
      )}

      {error && (
        <div style={{ color: "red", marginBottom: "16px", padding: "12px", background: "#ffe6e6", borderRadius: "6px" }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: "#f9f9f9", padding: "24px", borderRadius: "12px" }}>
        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", marginBottom: "4px", fontWeight: 600 }}>Your Name *</label>
          <input
            type="text"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            required
            style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", marginBottom: "4px", fontWeight: 600 }}>Email *</label>
          <input
            type="email"
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", marginBottom: "4px", fontWeight: 600 }}>Donation Amount (USD) *</label>
          <input
            type="number"
            min="1"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", marginBottom: "4px", fontWeight: 600 }}>Select Project (Optional)</label>
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          >
            <option value="">General Fund</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", marginBottom: "4px", fontWeight: 600 }}>Payment Method *</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          >
            <option value="credit_card">Credit Card</option>
            <option value="paypal">PayPal</option>
            <option value="bank_transfer">Bank Transfer</option>
          </select>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "4px", fontWeight: 600 }}>Message (Optional)</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            background: "#2e86de",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "1.1rem",
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Processing..." : "Donate Now"}
        </button>
      </form>
    </div>
    </section>
  );
};

export default Donate;