import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextInput, Checkbox } from '../ui';

interface BasicInfoProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const BasicInfo: React.FC<BasicInfoProps> = ({
  formData,
  updateField,
  updateNestedField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Basic Information</h2>

      <TextInput
        id="protocolTitle"
        label="Protocol Title"
        value={formData.protocolTitle}
        onChange={(value) => updateField('protocolTitle', value)}
        placeholder="Include the full protocol title"
        required
        helpText="Enter the complete title of your research protocol"
      />

      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-800 mb-4">Principal Investigator</h3>
        <p className="help-text mb-4">
          Any study that uses UH patients or accesses UH data is required to have a UH Principal Investigator
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            id="piName"
            label="Name"
            value={formData.principalInvestigator.name}
            onChange={(value) => updateNestedField('principalInvestigator', 'name', value)}
            required
          />
          <TextInput
            id="piDepartment"
            label="Primary Department"
            value={formData.principalInvestigator.department}
            onChange={(value) => updateNestedField('principalInvestigator', 'department', value)}
            required
          />
          <TextInput
            id="piPhone"
            label="Telephone Number"
            value={formData.principalInvestigator.phone}
            onChange={(value) => updateNestedField('principalInvestigator', 'phone', value)}
            type="tel"
            required
          />
          <TextInput
            id="piEmail"
            label="Email Address"
            value={formData.principalInvestigator.email}
            onChange={(value) => updateNestedField('principalInvestigator', 'email', value)}
            type="email"
            required
          />
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-800 mb-4">UH Faculty Advisor</h3>
        <p className="help-text mb-4">
          If the principal investigator's primary role at UH is resident, fellow or student, identify a faculty advisor.
        </p>

        <Checkbox
          id="facultyAdvisorNA"
          label="N/A - Faculty advisor not required"
          checked={formData.facultyAdvisorNA}
          onChange={(checked) => updateField('facultyAdvisorNA', checked)}
        />

        {!formData.facultyAdvisorNA && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <TextInput
              id="faName"
              label="Name"
              value={formData.facultyAdvisor.name}
              onChange={(value) => updateNestedField('facultyAdvisor', 'name', value)}
            />
            <TextInput
              id="faDepartment"
              label="Primary Department"
              value={formData.facultyAdvisor.department}
              onChange={(value) => updateNestedField('facultyAdvisor', 'department', value)}
            />
            <TextInput
              id="faPhone"
              label="Telephone Number"
              value={formData.facultyAdvisor.phone}
              onChange={(value) => updateNestedField('facultyAdvisor', 'phone', value)}
              type="tel"
            />
            <TextInput
              id="faEmail"
              label="Email Address"
              value={formData.facultyAdvisor.email}
              onChange={(value) => updateNestedField('facultyAdvisor', 'email', value)}
              type="email"
            />
          </div>
        )}
      </div>

      <div className="mt-6">
        <TextInput
          id="versionNumberOrDate"
          label="Version Number or Date"
          value={formData.versionNumberOrDate}
          onChange={(value) => updateField('versionNumberOrDate', value)}
          placeholder="e.g., Version 1.0 or 01/15/2024"
          helpText="Include the version number or date of this protocol if applicable"
        />
      </div>
    </div>
  );
};
