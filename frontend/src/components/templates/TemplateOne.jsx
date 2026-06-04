import React from "react";
export default function TemplateOne({ data }) {
  return (
    <div style={{ border: "2px solid #333", padding: "20px" }}>
      <h1>{data.name}</h1>
      <p>Email: {data.email}</p>
      <p>Phone: {data.phonenumber}</p>
      <p>Education: {data.education}</p>
      <p>Skills: {data.skills}</p>
      <p>
        <a href={data.linkedinurl}>LinkedIn</a> | <a href={data.githuburl}>GitHub</a>
      </p>
    </div>
  );
}