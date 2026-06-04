// mern/src/components/templates/TemplateTwo.jsx
import React from "react";
export default function TemplateTwo({ data }) {
  return (
    <div style={{ border: "2px dashed #007bff", padding: "20px", background: "#f0f8ff" }}>
      <h2 style={{ color: "#007bff" }}>{data.name}</h2>
      <ul>
        <li><strong>Email:</strong> {data.email}</li>
        <li><strong>Phone:</strong> {data.phonenumber}</li>
        <li><strong>Education:</strong> {data.education}</li>
        <li><strong>Skills:</strong> {data.skills}</li>
        <li>
          <a href={data.linkedinurl}>LinkedIn</a> | <a href={data.githuburl}>GitHub</a>
        </li>
      </ul>
    </div>
  );
}