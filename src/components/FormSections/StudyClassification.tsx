import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextInput, Checkbox, RadioGroup, YesNoRadio } from '../ui';

interface StudyClassificationProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const StudyClassification: React.FC<StudyClassificationProps> = ({
  formData,
  updateField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Study Classification</h2>

      <RadioGroup
        id="protocolOrigin"
        label="Indicate the origin of this protocol (who conceived of and leads the development of the protocol regardless of funding):"
        value={formData.protocolOrigin}
        onChange={(value) => updateField('protocolOrigin', value as IRBFormData['protocolOrigin'])}
        options={[
          { value: 'investigator', label: 'Investigator initiated', helpText: 'Investigator(s) developed protocol, regardless of funding' },
          { value: 'industry', label: 'Industry', helpText: 'Industry developed protocol' },
          { value: 'other', label: 'Other' },
        ]}
        required
      />

      {formData.protocolOrigin === 'other' && (
        <div className="ml-6 mb-4">
          <TextInput
            id="protocolOriginOther"
            label="Please specify"
            value={formData.protocolOriginOther}
            onChange={(value) => updateField('protocolOriginOther', value)}
          />
        </div>
      )}

      <YesNoRadio
        id="disapprovedByOtherIRB"
        label="Has this study been disapproved by or withdrawn from any other IRB?"
        value={formData.disapprovedByOtherIRB}
        onChange={(value) => updateField('disapprovedByOtherIRB', value)}
        required
      />

      <YesNoRadio
        id="multiSiteStudy"
        label="Is this a multi-site study where UH is intended to be the IRB of record for other sites?"
        value={formData.multiSiteStudy}
        onChange={(value) => updateField('multiSiteStudy', value)}
        required
        helpText={formData.multiSiteStudy === true ? 'Complete the Multi-Site UH IRB of Record Form. See SpartaIRB Library.' : undefined}
      />

      <YesNoRadio
        id="cancerTissueResearch"
        label="Does this study involve prospective cancer tissue (specimens) research?"
        value={formData.cancerTissueResearch}
        onChange={(value) => updateField('cancerTissueResearch', value)}
        required
      />

      {formData.cancerTissueResearch === true && (
        <div className="ml-6 mb-4">
          <TextInput
            id="prmcNumber"
            label="PRMC Number"
            value={formData.prmcNumber}
            onChange={(value) => updateField('prmcNumber', value)}
            placeholder="Enter PRMC number"
          />
        </div>
      )}

      <div className="mb-4">
        <p className="form-label">Type of Study (check all that apply):</p>
        <div className="space-y-2 mt-2">
          <Checkbox
            id="studyTypeDataChart"
            label="Data / Chart Review"
            checked={formData.studyTypeDataChart}
            onChange={(checked) => updateField('studyTypeDataChart', checked)}
          />
          <Checkbox
            id="studyTypeSpecimen"
            label="Specimen Analysis"
            checked={formData.studyTypeSpecimen}
            onChange={(checked) => updateField('studyTypeSpecimen', checked)}
          />
        </div>
      </div>

      {formData.studyTypeSpecimen && (
        <div className="ml-6 mb-4">
          <TextInput
            id="specimenTypes"
            label="Indicate the type of specimens:"
            value={formData.specimenTypes}
            onChange={(value) => updateField('specimenTypes', value)}
            placeholder="e.g., blood, tissue, corneas, etc."
          />
        </div>
      )}

      <YesNoRadio
        id="geneticAnalysis"
        label="Will the study include or potentially include genetic analysis or generation of genomic data?"
        value={formData.geneticAnalysis}
        onChange={(value) => updateField('geneticAnalysis', value)}
        required
        helpText={formData.geneticAnalysis === true ? 'Note: If performing genetic analysis, ensure you include provisions to obtain consent and complete UH Supplemental Form (HRP-503SUPP)' : undefined}
      />
    </div>
  );
};
