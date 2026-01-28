import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextArea } from '../ui';

interface DataCollectionProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const DataCollection: React.FC<DataCollectionProps> = ({
  formData,
  updateField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Data Collection & Analysis</h2>

      <TextArea
        id="nonIdentifiableDataElements"
        label="Data Elements"
        value={formData.nonIdentifiableDataElements}
        onChange={(value) => updateField('nonIdentifiableDataElements', value)}
        rows={6}
        helpText="List the non-identifiable data elements that will be collected/obtained for this research project or attach a data collection sheet. Note: You will list identifiable data elements in section 18.1."
      />

      <TextArea
        id="dataAnalysisPlan"
        label="Data Analysis Plan"
        value={formData.dataAnalysisPlan}
        onChange={(value) => updateField('dataAnalysisPlan', value)}
        rows={8}
        helpText="Describe your data analysis plan, including any summary statistics and statistical testing methods you plan to use. If applicable, provide a power analysis supporting your sample size, and describe primary and secondary study endpoints for hypothesis assessment. If this study is solely a research registry, repository or database and has no specific hypotheses, state as such."
      />

      <TextArea
        id="numberOfIndividuals"
        label="Number of Individuals"
        value={formData.numberOfIndividuals}
        onChange={(value) => updateField('numberOfIndividuals', value)}
        rows={4}
        helpText="From how many individuals will you be pulling data/charts and/or specimens? Provide the maximum number of subjects about which data, and/or from which specimens, will be collected. If you will include ≥500 individuals, you must provide a scientific justification for having such a large sample size."
      />
    </div>
  );
};
