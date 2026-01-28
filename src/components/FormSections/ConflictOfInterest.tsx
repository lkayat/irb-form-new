import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextArea, YesNoRadio } from '../ui';

interface ConflictOfInterestProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const ConflictOfInterest: React.FC<ConflictOfInterestProps> = ({
  formData,
  updateField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Conflict of Interests</h2>

      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
        <p className="text-sm text-blue-700">
          <strong>Note:</strong> It is the responsibility of the study team to ensure any conflict of interest identified as either financial or otherwise is appropriately managed.
        </p>
      </div>

      <YesNoRadio
        id="hasConflictOfInterest"
        label="Do any study personnel have potential financial interests in the form of inventorship, licensing, technology transfer, or patents related to this research study? Please include any additional relationships of concern."
        value={formData.hasConflictOfInterest}
        onChange={(value) => updateField('hasConflictOfInterest', value)}
        required
      />

      {formData.hasConflictOfInterest === true && (
        <div className="mt-4">
          <TextArea
            id="conflictOfInterestExplanation"
            label="Please list the individual(s) and explain the financial interest."
            value={formData.conflictOfInterestExplanation}
            onChange={(value) => updateField('conflictOfInterestExplanation', value)}
            rows={4}
          />
        </div>
      )}
    </div>
  );
};
