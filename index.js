
import { useState } from "react";
import QRCode from "qrcode.react";
import confetti from "canvas-confetti";

export default function Home() {
  const [amount, setAmount] = useState(101);
  const [note, setNote] = useState("");
  const upiId = "gorlaanvesh2@ybl";
  const upiLink = `upi://pay?pa=${upiId}&am=${amount}&cu=INR&tn=${note}`;

  const triggerConfetti = () => {
    confetti();
  };

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial" }}>
      <h1>🙏 Ganesh Festival Donations 🙏</h1>
      <img src="/logo.png" alt="Ganesh Logo" width="120" height="120" style={{ borderRadius: "50%", animation: "spin 6s linear infinite" }} />
      <h2>Select Donation Amount</h2>
      <div>
        {[101, 251, 501, 1001].map((val) => (
          <button key={val} onClick={() => setAmount(val)} style={{ margin: "5px", padding: "10px" }}>
            ₹{val}
          </button>
        ))}
      </div>
      <input type="number" placeholder="Custom Amount" onChange={(e) => setAmount(e.target.value)} style={{ margin: "10px", padding: "5px" }} />
      <input type="text" placeholder="Add Note" onChange={(e) => setNote(e.target.value)} style={{ margin: "10px", padding: "5px" }} />
      <div style={{ marginTop: "20px" }}>
        <QRCode value={upiLink} size={200} />
        <p><a href={upiLink}>Pay with UPI</a></p>
      </div>
      <button onClick={triggerConfetti} style={{ marginTop: "20px", padding: "10px", backgroundColor: "orange", color: "white" }}>I Paid 🎉</button>
    </div>
  );
}
