import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextInput, Checkbox, DateRangePicker, DynamicTable } from '../ui';

interface InclusionExclusionProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const InclusionExclusion: React.FC<InclusionExclusionProps> = ({
  formData,
  updateField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Inclusion and Exclusion Criteria</h2>

      <DateRangePicker
        fromId="dateRangeFrom"
        toId="dateRangeTo"
        label="Provide date range for record review:"
        fromValue={formData.dateRangeFrom}
        toValue={formData.dateRangeTo}
        onFromChange={(value) => updateField('dateRangeFrom', value)}
        onToChange={(value) => updateField('dateRangeTo', value)}
        disabled={formData.isProspective || formData.dateRangeOther}
      />

      <div className="space-y-2 mb-4">
        <Checkbox
          id="isProspective"
          label="This study is prospective and does not have an end date."
          checked={formData.isProspective}
          onChange={(checked) => {
            updateField('isProspective', checked);
            if (checked) {
              updateField('dateRangeOther', false);
            }
          }}
        />
        <Checkbox
          id="dateRangeOther"
          label="Other"
          checked={formData.dateRangeOther}
          onChange={(checked) => {
            updateField('dateRangeOther', checked);
            if (checked) {
              updateField('isProspective', false);
            }
          }}
        />
      </div>

      {formData.dateRangeOther && (
        <div className="ml-6 mb-4">
          <TextInput
            id="dateRangeOtherExplanation"
            label="Explain"
            value={formData.dateRangeOtherExplanation}
            onChange={(value) => updateField('dateRangeOtherExplanation', value)}
          />
        </div>
      )}

      <p className="text-sm text-gray-600 mb-4">
        Using the tables below, describe other inclusion and exclusion criteria that will define who will be included and excluded in your final study sample.
      </p>

      <DynamicTable
        label="Inclusion Criteria"
        items={formData.inclusionCriteria}
        onChange={(items) => updateField('inclusionCriteria', items)}
        placeholder="Enter inclusion criterion..."
        minRows={1}
        maxRows={10}
      />

      <DynamicTable
        label="Exclusion Criteria"
        items={formData.exclusionCriteria}
        onChange={(items) => updateField('exclusionCriteria', items)}
        placeholder="Enter exclusion criterion..."
        minRows={1}
        maxRows={10}
      />
    </div>
  );
};
