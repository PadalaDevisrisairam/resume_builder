import React from "react";
export default function TemplateSelector({ templates, selected, onSelect }) {
    return (
        <div>
            <h3>Select a Template</h3>
            {templates.map((Template, idx) => (
                <button
                    key={idx}
                    onClick={() => onSelect(idx)}
                    style={{
                        fontWeight: selected === idx ? "bold" : "normal",
                        background: selected === idx ? "#007bff" : "#fff",
                        color: selected === idx ? "#fff" : "#000",
                        margin: "0 5px"
                    }}
                >
                    Template {idx + 1}
                </button>
            ))}
        </div>
    );
}