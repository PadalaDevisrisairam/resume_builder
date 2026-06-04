import React, { useState } from "react";
import TemplateOne from "../templates/TemplateOne";
import TemplateTwo from "../templates/TemplateTwo";
import TemplateSelector from "./TemplateSelector";

const templates = [TemplateOne, TemplateTwo];

export default function ResumeDisplay({ resumeData }) {
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const SelectedTemplate = templates[selectedTemplate];

  return (
    <div>
      <TemplateSelector
        templates={templates}
        selected={selectedTemplate}
        onSelect={setSelectedTemplate}
      />
      <SelectedTemplate data={resumeData} />
    </div>
  );
}