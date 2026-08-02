import { Check } from "lucide-react";

export const PlanCard = ({ plan, onSelect, isCurrent, billing }) => {
  const price = billing === "monthly" ? plan.price : (plan.price * 10).toFixed(2);
  const period = billing === "monthly" ? "month" : "year";

  return (
    <div className={`sv-card p-8 flex flex-col justify-between transition-all ${isCurrent ? 'border-[#E50000] shadow-[0_10px_30px_rgba(229,0,0,0.15)]' : 'border-[#262626] hover:border-[#333]'}`}>
      <div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: "#fff" }}>{plan.name}</h3>
        <p style={{ fontSize: 13, color: "#999", lineHeight: 1.6, marginBottom: 24 }}>
          {plan.name === "Basic" && "Enjoy an extensive library of movies and shows, featuring a range of content including recently released titles."}
          {plan.name === "Standard" && "Access to a wider selection of movies and shows, including most new releases and exclusive StreamVibe content."}
          {plan.name === "Premium" && "Access to the widest selection of movies and shows, including all new releases and Offline Viewing."}
        </p>
        
        <div style={{ marginBottom: 28 }}>
          <span style={{ fontSize: 36, fontWeight: 900, color: "#fff" }}>${price}</span>
          <span style={{ fontSize: 13, color: "#888", fontWeight: 400 }}>/{period}</span>
        </div>

        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
          {plan.features.map((feat, idx) => (
            <li key={idx} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#ccc" }}>
              <Check className="w-4 h-4 text-[#E50000] shrink-0" strokeWidth={3} /> {feat}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={() => onSelect({ ...plan, mode: "trial", price, period })}
          disabled={isCurrent}
          style={{
            flex: 1,
            background: "#1A1A1A",
            border: "1px solid #262626",
            borderRadius: 8,
            padding: "12px 0",
            fontSize: 13,
            fontWeight: 600,
            color: "#fff",
            cursor: isCurrent ? "not-allowed" : "pointer"
          }}
        >
          {isCurrent ? "Active" : "Start Free Trial"}
        </button>
        <button
          onClick={() => onSelect({ ...plan, mode: "choose", price, period })}
          disabled={isCurrent}
          className="sv-btn-red"
          style={{
            flex: 1,
            borderRadius: 8,
            fontSize: 13,
            justifyContent: "center",
            opacity: isCurrent ? 0.5 : 1,
            cursor: isCurrent ? "not-allowed" : "pointer"
          }}
        >
          Choose Plan
        </button>
      </div>
    </div>
  );
};