import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextInput, Checkbox } from '../ui';

interface DataSourcesProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const DataSources: React.FC<DataSourcesProps> = ({
  formData,
  updateField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Source of Data/Charts and/or Specimens</h2>

      <p className="help-text mb-4">
        Indicate the source of the data/charts and/or specimens (select all that apply):
      </p>

      <div className="space-y-4">
        <Checkbox
          id="dataFromInvestigatorDept"
          label="Data/charts from the practice of the investigator or from his or her Department/Division"
          checked={formData.dataFromInvestigatorDept}
          onChange={(checked) => updateField('dataFromInvestigatorDept', checked)}
        />

        <div>
          <Checkbox
            id="dataFromOtherDepts"
            label="Data/charts from other Department(s)"
            checked={formData.dataFromOtherDepts}
            onChange={(checked) => updateField('dataFromOtherDepts', checked)}
          />
          {formData.dataFromOtherDepts && (
            <div className="ml-6 mt-2">
              <TextInput
                id="dataFromOtherDeptsNames"
                label="Insert name of Department"
                value={formData.dataFromOtherDeptsNames}
                onChange={(value) => updateField('dataFromOtherDeptsNames', value)}
                helpText="If intending to use patient charts from another department, it's a requirement to have at least one of the following: An investigator from the supporting department(s) on the study team, or supporting department(s) approval has been submitted/obtained in SpartaIRB via ancillary review, or via a letter of support attached to the smart form."
              />
            </div>
          )}
        </div>

        <div>
          <Checkbox
            id="dataFromRegistry"
            label="Data or specimens from an established research registry, repository or database, or collected for research purposes under another IRB-approved project"
            checked={formData.dataFromRegistry}
            onChange={(checked) => updateField('dataFromRegistry', checked)}
          />
          {formData.dataFromRegistry && (
            <div className="ml-6 mt-2 space-y-2">
              <TextInput
                id="dataFromRegistryIRBNumber"
                label="Insert IRB number or origin"
                value={formData.dataFromRegistryIRBNumber}
                onChange={(value) => updateField('dataFromRegistryIRBNumber', value)}
                helpText="Please attach documentation of permission to access data or specimens"
              />
              <Checkbox
                id="consentAttestation"
                label="I attest that study participants gave their consent to use their data/specimens for future research or that the data/specimens were obtained under a waiver of consent."
                checked={formData.consentAttestation}
                onChange={(checked) => updateField('consentAttestation', checked)}
              />
            </div>
          )}
        </div>

        <div>
          <Checkbox
            id="discardedSpecimens"
            label="Specimens initially collected for clinical purposes and discarded or archived (e.g., tissues that would otherwise be discarded or incinerated)"
            checked={formData.discardedSpecimens}
            onChange={(checked) => updateField('discardedSpecimens', checked)}
          />
          {formData.discardedSpecimens && (
            <div className="ml-6 mt-2">
              <TextInput
                id="discardedSpecimensExplanation"
                label="Explain"
                value={formData.discardedSpecimensExplanation}
                onChange={(value) => updateField('discardedSpecimensExplanation', value)}
                helpText="Note: When discarded tissues are used you must either have permission from the Department of Pathology, or a Pathologist on the study table as a Co-Investigator"
              />
            </div>
          )}
        </div>

        <div>
          <Checkbox
            id="dataSourceOther"
            label="Other"
            checked={formData.dataSourceOther}
            onChange={(checked) => updateField('dataSourceOther', checked)}
          />
          {formData.dataSourceOther && (
            <div className="ml-6 mt-2">
              <TextInput
                id="dataSourceOtherExplanation"
                label="Specify"
                value={formData.dataSourceOtherExplanation}
                onChange={(value) => updateField('dataSourceOtherExplanation', value)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
