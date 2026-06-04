// ResumeBuilder.jsx
// Architecture:
//   <App>
//     <TemplatePicker>   — Step 1: choose layout
//     <ResumeForm>       — Step 2: fill details
//     <ResumePreview>    — Step 3: live preview + PDF download
//       <TemplateModern>
//       <TemplateClassic>
//       <TemplateMinimal>
//       <TemplateBold>

import { useState, useRef } from "react";

// ─────────────────────────────────────────────
// TEMPLATES CONFIG
// ─────────────────────────────────────────────
const TEMPLATES = [
  { id: "modern",    name: "Modern",    tag: "Popular",      accent: "#4f46e5", dark: "#312e81" },
  { id: "classic",   name: "Classic",   tag: "Timeless",     accent: "#0f766e", dark: "#134e4a" },
  { id: "minimal",   name: "Minimal",   tag: "Clean",        accent: "#374151", dark: "#111827" },
  { id: "bold",      name: "Bold",      tag: "Creative",     accent: "#be123c", dark: "#881337" },
];

// ─────────────────────────────────────────────
// MINI THUMBNAIL
// ─────────────────────────────────────────────
function MiniResume({ template, isSelected }) {
  const { accent, id } = template;
  const Bar = ({ w = "100%", h = 4, color = "#e5e7eb", mt = 4 }) => (
    <div style={{ width: w, height: h, background: color, borderRadius: 99, marginTop: mt }} />
  );

  const layouts = {
    modern: (
      <div style={{ display: "flex", height: "100%" }}>
        <div style={{ width: 38, background: accent, padding: "8px 5px" }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(255,255,255,0.25)", margin: "0 auto 6px" }} />
          <Bar w="80%" h={3} color="rgba(255,255,255,0.35)" mt={6} />
          <Bar w="60%" h={3} color="rgba(255,255,255,0.25)" mt={4} />
          <Bar w="70%" h={3} color="rgba(255,255,255,0.25)" mt={10} />
          <Bar w="55%" h={3} color="rgba(255,255,255,0.25)" mt={4} />
        </div>
        <div style={{ flex: 1, padding: "8px 7px" }}>
          <Bar w="70%" h={5} color="#1f2937" mt={0} />
          <Bar w="50%" h={3} color="#9ca3af" mt={4} />
          <div style={{ height: 1, background: accent, marginTop: 7 }} />
          <Bar w="40%" h={4} color={accent} mt={7} />
          <Bar w="90%" h={3} color="#d1d5db" mt={4} />
          <Bar w="80%" h={3} color="#d1d5db" mt={3} />
          <Bar w="40%" h={4} color={accent} mt={8} />
          <Bar w="90%" h={3} color="#d1d5db" mt={4} />
        </div>
      </div>
    ),
    classic: (
      <div>
        <div style={{ borderBottom: `3px solid ${accent}`, padding: "10px 10px 8px" }}>
          <Bar w="55%" h={6} color="#1f2937" mt={0} />
          <Bar w="40%" h={3} color="#6b7280" mt={4} />
        </div>
        <div style={{ padding: "8px 10px" }}>
          <Bar w="35%" h={4} color={accent} mt={0} />
          <Bar w="90%" h={3} color="#d1d5db" mt={4} />
          <Bar w="80%" h={3} color="#d1d5db" mt={3} />
          <Bar w="35%" h={4} color={accent} mt={9} />
          <Bar w="90%" h={3} color="#d1d5db" mt={4} />
          <Bar w="70%" h={3} color="#d1d5db" mt={3} />
        </div>
      </div>
    ),
    minimal: (
      <div style={{ padding: "10px 10px" }}>
        <Bar w="60%" h={7} color="#111827" mt={0} />
        <Bar w="42%" h={3} color="#9ca3af" mt={4} />
        <div style={{ height: "0.5px", background: "#e5e7eb", marginTop: 7 }} />
        <Bar w="30%" h={4} color="#374151" mt={7} />
        <Bar w="90%" h={3} color="#d1d5db" mt={4} />
        <Bar w="85%" h={3} color="#d1d5db" mt={3} />
        <Bar w="30%" h={4} color="#374151" mt={9} />
        <Bar w="90%" h={3} color="#d1d5db" mt={4} />
      </div>
    ),
    bold: (
      <div>
        <div style={{ background: accent, padding: "10px 10px 8px" }}>
          <Bar w="65%" h={6} color="#fff" mt={0} />
          <Bar w="45%" h={3} color="rgba(255,255,255,0.55)" mt={4} />
        </div>
        <div style={{ padding: "8px 10px" }}>
          <Bar w="35%" h={4} color={accent} mt={0} />
          <Bar w="90%" h={3} color="#d1d5db" mt={4} />
          <Bar w="80%" h={3} color="#d1d5db" mt={3} />
          <Bar w="35%" h={4} color={accent} mt={9} />
          <Bar w="90%" h={3} color="#d1d5db" mt={4} />
        </div>
      </div>
    ),
  };

  return (
    <div style={{
      width: "100%", aspectRatio: "0.707", background: "#fff", borderRadius: 6, overflow: "hidden",
      border: isSelected ? `2px solid ${accent}` : "1.5px solid #e5e7eb",
      boxShadow: isSelected ? `0 0 0 3px ${accent}22` : "0 1px 4px rgba(0,0,0,0.06)",
      transition: "all 0.2s",
    }}>
      {layouts[id]}
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP 1 — TEMPLATE PICKER
// ─────────────────────────────────────────────
function TemplatePicker({ selected, onSelect, onNext }) {
  const [hovered, setHovered] = useState(null);
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: "#0f172a", margin: 0 }}>Choose Your Template</h2>
        <p style={{ color: "#64748b", marginTop: 6, fontSize: 14 }}>Pick a layout that fits your style</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 20 }}>
        {TEMPLATES.map((t) => (
          <div key={t.id} onClick={() => onSelect(t.id)}
            onMouseEnter={() => setHovered(t.id)} onMouseLeave={() => setHovered(null)}
            style={{ cursor: "pointer", transform: hovered === t.id ? "translateY(-3px)" : "none", transition: "transform 0.2s", position: "relative" }}>
            <div style={{
              position: "absolute", top: 8, left: 8, zIndex: 1,
              background: t.accent, color: "#fff", fontSize: 9, fontWeight: 700,
              padding: "2px 7px", borderRadius: 99, textTransform: "uppercase", letterSpacing: "0.3px"
            }}>{t.tag}</div>
            {selected === t.id && (
              <div style={{
                position: "absolute", top: 8, right: 8, zIndex: 1, width: 20, height: 20,
                borderRadius: "50%", background: t.accent, display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
            <MiniResume template={t} isSelected={selected === t.id} />
            <p style={{ marginTop: 8, fontSize: 13, fontWeight: selected === t.id ? 600 : 500, color: selected === t.id ? t.accent : "#334155", textAlign: "center" }}>
              {t.name}
            </p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end" }}>
        <button onClick={onNext} disabled={!selected}
          style={{
            padding: "11px 28px", borderRadius: 8, border: "none",
            background: selected ? TEMPLATES.find(t => t.id === selected)?.accent : "#cbd5e1",
            color: "#fff", fontSize: 14, fontWeight: 600, cursor: selected ? "pointer" : "not-allowed", transition: "opacity 0.15s"
          }}>
          Continue →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// STEP 2 — RESUME FORM
// ─────────────────────────────────────────────
function ResumeForm({ formData, onChange, onBack, onNext, accent }) {
  const fields = [
    { name: "name",       label: "Full Name",       type: "input",    placeholder: "e.g. Arjun Sharma" },
    { name: "jobTitle",   label: "Job Title",        type: "input",    placeholder: "e.g. Frontend Developer" },
    { name: "email",      label: "Email",            type: "input",    placeholder: "arjun@email.com" },
    { name: "phone",      label: "Phone",            type: "input",    placeholder: "+91 98765 43210" },
    { name: "location",   label: "Location",         type: "input",    placeholder: "Hyderabad, India" },
    { name: "summary",    label: "Professional Summary", type: "textarea", placeholder: "Brief overview of your profile..." },
    { name: "experience", label: "Work Experience",  type: "textarea", placeholder: "Company · Role · Duration\n- Achievement 1\n- Achievement 2" },
    { name: "education",  label: "Education",        type: "textarea", placeholder: "Degree · College · Year\nCGPA / Percentage" },
    { name: "skills",     label: "Skills",           type: "textarea", placeholder: "React, JavaScript, Node.js, Python..." },
  ];

  const isValid = formData.name && formData.email && formData.phone;

  const inputStyle = {
    width: "100%", padding: "10px 12px", border: "1.5px solid #e2e8f0",
    borderRadius: 8, fontSize: 14, color: "#1e293b", background: "#fff",
    boxSizing: "border-box", fontFamily: "inherit", outline: "none",
    transition: "border-color 0.15s",
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: "#0f172a", margin: 0 }}>Fill Your Details</h2>
        <p style={{ color: "#64748b", marginTop: 6, fontSize: 14 }}>This info will appear in your resume</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 20px" }}>
        {fields.map(({ name, label, type, placeholder }) => (
          <div key={name} style={{ gridColumn: type === "textarea" ? "1 / -1" : "auto" }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.4px" }}>
              {label} {["name","email","phone"].includes(name) && <span style={{ color: "#ef4444" }}>*</span>}
            </label>
            {type === "textarea" ? (
              <textarea name={name} value={formData[name]} onChange={onChange} placeholder={placeholder} rows={3}
                style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                onFocus={e => e.target.style.borderColor = accent}
                onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
            ) : (
              <input type="text" name={name} value={formData[name]} onChange={onChange} placeholder={placeholder}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = accent}
                onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
            )}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 32, display: "flex", justifyContent: "space-between" }}>
        <button onClick={onBack} style={{ padding: "11px 24px", borderRadius: 8, border: "1.5px solid #e2e8f0", background: "#fff", color: "#475569", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
          ← Back
        </button>
        <button onClick={onNext} disabled={!isValid}
          style={{ padding: "11px 28px", borderRadius: 8, border: "none", background: isValid ? accent : "#cbd5e1", color: "#fff", fontSize: 14, fontWeight: 600, cursor: isValid ? "pointer" : "not-allowed" }}>
          Preview Resume →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// RESUME TEMPLATES — actual styled resumes
// ─────────────────────────────────────────────

function Section({ title, content, accent, titleStyle = {} }) {
  if (!content?.trim()) return null;
  return (
    <div style={{ marginBottom: 16 }}>
      <h3 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: accent, margin: "0 0 6px", ...titleStyle }}>{title}</h3>
      <div style={{ height: 1.5, background: accent, marginBottom: 8, opacity: 0.25 }} />
      <p style={{ fontSize: 12, lineHeight: 1.7, color: "#374151", margin: 0, whiteSpace: "pre-line" }}>{content}</p>
    </div>
  );
}

function TemplateModern({ data, accent }) {
  return (
    <div style={{ display: "flex", minHeight: "100%", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width: 180, background: accent, padding: "28px 16px", flexShrink: 0 }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,0.2)", margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", fontWeight: 700 }}>
          {data.name ? data.name[0].toUpperCase() : "?"}
        </div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 4 }}>Contact</div>
        {data.email    && <p style={{ color: "#fff", fontSize: 10, margin: "4px 0", wordBreak: "break-all" }}>{data.email}</p>}
        {data.phone    && <p style={{ color: "#fff", fontSize: 10, margin: "4px 0" }}>{data.phone}</p>}
        {data.location && <p style={{ color: "#fff", fontSize: 10, margin: "4px 0" }}>{data.location}</p>}
        {data.skills && (
          <div style={{ marginTop: 16 }}>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 6 }}>Skills</div>
            {data.skills.split(/[,\n]+/).filter(Boolean).map((s, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontSize: 9, padding: "3px 8px", borderRadius: 99, display: "inline-block", margin: "2px 2px 2px 0" }}>{s.trim()}</div>
            ))}
          </div>
        )}
      </div>
      {/* Main */}
      <div style={{ flex: 1, padding: "28px 24px" }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", margin: "0 0 2px" }}>{data.name || "Your Name"}</h1>
        {data.jobTitle && <p style={{ fontSize: 13, color: accent, fontWeight: 600, margin: "0 0 12px" }}>{data.jobTitle}</p>}
        {data.summary && <p style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.7, marginBottom: 16, borderLeft: `3px solid ${accent}`, paddingLeft: 10 }}>{data.summary}</p>}
        <Section title="Experience" content={data.experience} accent={accent} />
        <Section title="Education" content={data.education} accent={accent} />
      </div>
    </div>
  );
}

function TemplateClassic({ data, accent }) {
  return (
    <div style={{ padding: "32px 36px", fontFamily: "Georgia, serif" }}>
      <div style={{ textAlign: "center", borderBottom: `3px solid ${accent}`, paddingBottom: 16, marginBottom: 20 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "#0f172a", margin: "0 0 4px", letterSpacing: "-0.5px" }}>{data.name || "Your Name"}</h1>
        {data.jobTitle && <p style={{ fontSize: 13, color: accent, fontWeight: 600, margin: "0 0 8px", fontFamily: "'Segoe UI', sans-serif" }}>{data.jobTitle}</p>}
        <div style={{ display: "flex", justifyContent: "center", gap: 16, fontSize: 11, color: "#6b7280", flexWrap: "wrap", fontFamily: "'Segoe UI', sans-serif" }}>
          {data.email    && <span>{data.email}</span>}
          {data.phone    && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
      </div>
      {data.summary && (
        <div style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 12, lineHeight: 1.8, color: "#374151", fontStyle: "italic", textAlign: "center" }}>{data.summary}</p>
        </div>
      )}
      <Section title="Experience" content={data.experience} accent={accent} />
      <Section title="Education"  content={data.education}  accent={accent} />
      {data.skills && (
        <div>
          <h3 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: accent, margin: "0 0 6px" }}>Skills</h3>
          <div style={{ height: 1.5, background: accent, marginBottom: 8, opacity: 0.25 }} />
          <p style={{ fontSize: 12, color: "#374151" }}>{data.skills}</p>
        </div>
      )}
    </div>
  );
}

function TemplateMinimal({ data, accent }) {
  return (
    <div style={{ padding: "36px 40px", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 300, color: "#0f172a", margin: "0 0 2px", letterSpacing: "-1px" }}>{data.name || "Your Name"}</h1>
      {data.jobTitle && <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 4px", fontWeight: 400 }}>{data.jobTitle}</p>}
      <div style={{ display: "flex", gap: 14, fontSize: 11, color: "#9ca3af", marginBottom: 24, flexWrap: "wrap" }}>
        {data.email    && <span>{data.email}</span>}
        {data.phone    && <span>{data.phone}</span>}
        {data.location && <span>{data.location}</span>}
      </div>
      <div style={{ height: 1, background: "#e5e7eb", marginBottom: 20 }} />
      {data.summary && <p style={{ fontSize: 12, lineHeight: 1.8, color: "#4b5563", marginBottom: 20 }}>{data.summary}</p>}
      <Section title="Experience" content={data.experience} accent={accent} />
      <Section title="Education"  content={data.education}  accent={accent} />
      {data.skills && (
        <div>
          <h3 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: accent, margin: "0 0 6px" }}>Skills</h3>
          <div style={{ height: 1.5, background: accent, marginBottom: 8, opacity: 0.25 }} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {data.skills.split(/[,\n]+/).filter(Boolean).map((s, i) => (
              <span key={i} style={{ border: `1px solid #e5e7eb`, color: "#374151", fontSize: 11, padding: "3px 10px", borderRadius: 99 }}>{s.trim()}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function TemplateBold({ data, accent }) {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ background: accent, padding: "28px 32px 24px" }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#fff", margin: "0 0 4px", letterSpacing: "-0.5px" }}>{data.name || "Your Name"}</h1>
        {data.jobTitle && <p style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", margin: "0 0 10px", fontWeight: 500 }}>{data.jobTitle}</p>}
        <div style={{ display: "flex", gap: 16, fontSize: 11, color: "rgba(255,255,255,0.65)", flexWrap: "wrap" }}>
          {data.email    && <span>✉ {data.email}</span>}
          {data.phone    && <span>✆ {data.phone}</span>}
          {data.location && <span>⌖ {data.location}</span>}
        </div>
      </div>
      <div style={{ padding: "24px 32px" }}>
        {data.summary && <p style={{ fontSize: 12, lineHeight: 1.8, color: "#4b5563", marginBottom: 16, background: "#fef2f2", padding: "10px 14px", borderRadius: 6, borderLeft: `4px solid ${accent}` }}>{data.summary}</p>}
        <Section title="Experience" content={data.experience} accent={accent} />
        <Section title="Education"  content={data.education}  accent={accent} />
        {data.skills && (
          <div>
            <h3 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: accent, margin: "0 0 6px" }}>Skills</h3>
            <div style={{ height: 1.5, background: accent, marginBottom: 8, opacity: 0.25 }} />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {data.skills.split(/[,\n]+/).filter(Boolean).map((s, i) => (
                <span key={i} style={{ background: accent + "18", color: accent, fontSize: 11, padding: "3px 10px", borderRadius: 99, fontWeight: 600 }}>{s.trim()}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const TEMPLATE_COMPONENTS = {
  modern:    TemplateModern,
  classic:   TemplateClassic,
  minimal:   TemplateMinimal,
  bold:      TemplateBold,
};

// ─────────────────────────────────────────────
// STEP 3 — PREVIEW + PDF
// ─────────────────────────────────────────────
function ResumePreview({ formData, templateId, onBack }) {
  const resumeRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const template = TEMPLATES.find(t => t.id === templateId);
  const TemplateComponent = TEMPLATE_COMPONENTS[templateId] || TemplateModern;

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const { default: html2canvas } = await import("https://esm.sh/html2canvas@1.4.1");
      const { default: jsPDF } = await import("https://esm.sh/jspdf@2.5.1");
      const canvas = await html2canvas(resumeRef.current, { scale: 2, useCORS: true, backgroundColor: "#fff" });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${formData.name || "resume"}_resume.pdf`);
    } catch (e) {
      alert("PDF download failed. Please try again.");
    }
    setDownloading(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: "#0f172a", margin: 0 }}>Your Resume</h2>
          <p style={{ color: "#64748b", marginTop: 6, fontSize: 14 }}>
            Template: <strong style={{ color: template?.accent }}>{template?.name}</strong>
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onBack} style={{ padding: "10px 20px", borderRadius: 8, border: "1.5px solid #e2e8f0", background: "#fff", color: "#475569", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            ← Edit
          </button>
          <button onClick={handleDownload} disabled={downloading}
            style={{ padding: "10px 22px", borderRadius: 8, border: "none", background: downloading ? "#94a3b8" : template?.accent, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 7 }}>
            {downloading ? "Generating..." : "⬇ Download PDF"}
          </button>
        </div>
      </div>

      {/* A4 Preview */}
      <div style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.12)", borderRadius: 8, overflow: "hidden", background: "#fff", maxWidth: 700, margin: "0 auto" }}>
        <div ref={resumeRef} style={{ width: "100%", minHeight: 900, background: "#fff" }}>
          <TemplateComponent data={formData} accent={template?.accent || "#4f46e5"} />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// STEPPER INDICATOR
// ─────────────────────────────────────────────
function Stepper({ step, accent }) {
  const steps = ["Choose Template", "Fill Details", "Preview & Download"];
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 36 }}>
      {steps.map((label, i) => {
        const num = i + 1;
        const active = step === num;
        const done = step > num;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: done ? accent : active ? accent : "#e2e8f0",
                color: done || active ? "#fff" : "#94a3b8",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, transition: "all 0.3s"
              }}>
                {done ? "✓" : num}
              </div>
              <span style={{ fontSize: 12, fontWeight: active ? 600 : 400, color: active ? "#0f172a" : done ? "#64748b" : "#94a3b8" }}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: 1.5, background: done ? accent : "#e2e8f0", margin: "0 12px", transition: "background 0.3s" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────
const EMPTY_FORM = { name: "", jobTitle: "", email: "", phone: "", location: "", summary: "", experience: "", education: "", skills: "" };

export default function ResumeBuilder() {
  const [step, setStep] = useState(1);
  const [templateId, setTemplateId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const template = TEMPLATES.find(t => t.id === templateId);
  const accent = template?.accent || "#4f46e5";

  const handleFormChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: "40px 24px", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 36 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>📄</div>
          <span style={{ fontSize: 17, fontWeight: 700, color: "#0f172a" }}>ResumeBuilder</span>
        </div>

        <Stepper step={step} accent={accent} />

        <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e2e8f0", padding: "32px 36px", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
          {step === 1 && (
            <TemplatePicker selected={templateId} onSelect={setTemplateId} onNext={() => setStep(2)} />
          )}
          {step === 2 && (
            <ResumeForm formData={formData} onChange={handleFormChange} onBack={() => setStep(1)} onNext={() => setStep(3)} accent={accent} />
          )}
          {step === 3 && (
            <ResumePreview formData={formData} templateId={templateId} onBack={() => setStep(2)} />
          )}
        </div>
      </div>
    </div>
  );
}