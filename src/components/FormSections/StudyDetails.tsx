import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextArea } from '../ui';

interface StudyDetailsProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const StudyDetails: React.FC<StudyDetailsProps> = ({
  formData,
  updateField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Study Details</h2>

      <TextArea
        id="objectives"
        label="Objectives"
        value={formData.objectives}
        onChange={(value) => updateField('objectives', value)}
        rows={6}
        required
        helpText="Describe or list the objectives for the study. State the hypothesis being tested, if applicable. If the purpose of the study is solely to create a research registry, repository, or database, it is acceptable to list that as the only objective for the study."
      />

      <TextArea
        id="background"
        label="Background"
        value={formData.background}
        onChange={(value) => updateField('background', value)}
        rows={8}
        required
        helpText="Concisely review the relevant published literature on the topic and any prior experience you have had in the field. Describe gaps in current knowledge and state how your research will add to existing knowledge. Include any relevant preliminary data."
      />

      <TextArea
        id="references"
        label="References"
        value={formData.references}
        onChange={(value) => updateField('references', value)}
        rows={6}
        helpText="List references. Note: Use of ICMJE/Vancouver/PubMed/Medline Format is recommended. Please refer to http://www.icmje.org/recommendations/ for guidelines."
      />
    </div>
  );
};
