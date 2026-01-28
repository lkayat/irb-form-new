import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextInput, TextArea, Checkbox } from '../ui';

interface ConsentWaiverProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const ConsentWaiver: React.FC<ConsentWaiverProps> = ({
  formData,
  updateField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Waiver of Consent/Assent</h2>

      <div className="mb-6">
        <p className="form-label">Vulnerable Populations</p>
        <p className="help-text mb-3">
          Indicate if you will target (meaning your inclusion criteria specify these populations are being studied) the following special populations:
        </p>
        <div className="space-y-2">
          <div>
            <Checkbox
              id="vulnerableMinors"
              label="Minors (infants, children, teenagers)"
              checked={formData.vulnerablePopulationsMinors}
              onChange={(checked) => updateField('vulnerablePopulationsMinors', checked)}
            />
            {formData.vulnerablePopulationsMinors && (
              <div className="ml-6 mt-1">
                <Checkbox
                  id="vulnerableMinorsWaiver"
                  label="I am requesting waivers of assent and parental permission."
                  checked={formData.vulnerablePopulationsMinorsWaiver}
                  onChange={(checked) => updateField('vulnerablePopulationsMinorsWaiver', checked)}
                />
              </div>
            )}
          </div>
          <Checkbox
            id="vulnerablePrisoners"
            label="Prisoners"
            checked={formData.vulnerablePopulationsPrisoners}
            onChange={(checked) => updateField('vulnerablePopulationsPrisoners', checked)}
          />
          <Checkbox
            id="vulnerableNone"
            label="None of the above"
            checked={formData.vulnerablePopulationsNone}
            onChange={(checked) => {
              updateField('vulnerablePopulationsNone', checked);
              if (checked) {
                updateField('vulnerablePopulationsMinors', false);
                updateField('vulnerablePopulationsMinorsWaiver', false);
                updateField('vulnerablePopulationsPrisoners', false);
              }
            }}
          />
        </div>
      </div>

      <div className="mb-6">
        <p className="form-label">Waiver of Consent</p>
        <Checkbox
          id="requestingWaiverOfConsent"
          label="I am requesting a full waiver of consent and attest to the following:"
          checked={formData.requestingWaiverOfConsent}
          onChange={(checked) => updateField('requestingWaiverOfConsent', checked)}
        />

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-3 mb-4">
          <p className="text-sm text-yellow-700">
            <strong>Note:</strong> Waivers of consent cannot be granted if you will conduct genetic analysis on specimens or if you will include neonates of uncertain viability. The study will need to include provisions to obtain consent and the UH Supplemental Form (HRP-503SUPP) will need to be completed.
          </p>
        </div>
      </div>

      {formData.requestingWaiverOfConsent && (
        <div className="space-y-4">
          <TextArea
            id="waiverRationale"
            label="Give a rationale for the request for a full waiver of consent (modify if needed):"
            value={formData.waiverRationale}
            onChange={(value) => updateField('waiverRationale', value)}
            rows={4}
          />

          <TextArea
            id="minimalRiskExplanation"
            label="Explain how the research involves no more than minimal risk (modify if needed):"
            value={formData.minimalRiskExplanation}
            onChange={(value) => updateField('minimalRiskExplanation', value)}
            rows={4}
          />

          <TextArea
            id="rightsWelfareExplanation"
            label="Explain why the waiver of consent will not adversely affect the rights and welfare of the participants (modify if needed):"
            value={formData.rightsWelfareExplanation}
            onChange={(value) => updateField('rightsWelfareExplanation', value)}
            rows={4}
          />

          <TextArea
            id="practicabilityExplanation"
            label="Explain why the research could not practicably be carried out without the waiver of consent (modify as needed):"
            value={formData.practicabilityExplanation}
            onChange={(value) => updateField('practicabilityExplanation', value)}
            rows={4}
          />

          <TextArea
            id="postParticipationInfo"
            label="Whenever appropriate, will the subjects be provided with additional pertinent information after participation? (modify as needed)"
            value={formData.postParticipationInfo}
            onChange={(value) => updateField('postParticipationInfo', value)}
            rows={3}
          />

          <TextInput
            id="fdaRegulated"
            label="Is the research FDA-regulated? (modify as needed)"
            value={formData.fdaRegulated}
            onChange={(value) => updateField('fdaRegulated', value)}
          />
        </div>
      )}
    </div>
  );
};
