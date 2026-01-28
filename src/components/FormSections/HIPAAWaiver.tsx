import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextInput, TextArea, Checkbox, RadioGroup } from '../ui';

interface HIPAAWaiverProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const HIPAAWaiver: React.FC<HIPAAWaiverProps> = ({
  formData,
  updateField,
  updateNestedField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Request for Waiver of HIPAA Authorization</h2>

      <Checkbox
        id="hipaaNA"
        label="N/A - This study does not collect, access, use, or distribute any Protected Health Information (PHI)"
        checked={formData.hipaaNA}
        onChange={(checked) => updateField('hipaaNA', checked)}
        helpText="Check this if the study does not involve PHI and leave the rest of this section blank."
      />

      {!formData.hipaaNA && (
        <div className="mt-6">
          <p className="form-label">Indicate the identifiers for which you are seeking a full waiver of Authorization:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
            <Checkbox
              id="hipaaName"
              label="Name"
              checked={formData.hipaaIdentifiers.name}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'name', checked)}
            />
            <Checkbox
              id="hipaaAddress"
              label="Address (e.g., Zip code, other geographical designation)"
              checked={formData.hipaaIdentifiers.address}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'address', checked)}
            />
            <Checkbox
              id="hipaaDates"
              label="Dates related to an individual (e.g., Date of admission, birth, surgery; age if over 89)"
              checked={formData.hipaaIdentifiers.dates}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'dates', checked)}
            />
            <Checkbox
              id="hipaaTelephone"
              label="Telephone number"
              checked={formData.hipaaIdentifiers.telephone}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'telephone', checked)}
            />
            <Checkbox
              id="hipaaFax"
              label="Fax number"
              checked={formData.hipaaIdentifiers.fax}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'fax', checked)}
            />
            <Checkbox
              id="hipaaEmail"
              label="Email address"
              checked={formData.hipaaIdentifiers.email}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'email', checked)}
            />
            <Checkbox
              id="hipaaSSN"
              label="Social security number"
              checked={formData.hipaaIdentifiers.ssn}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'ssn', checked)}
            />
            <Checkbox
              id="hipaaMRN"
              label="Medical record number"
              checked={formData.hipaaIdentifiers.mrn}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'mrn', checked)}
            />
            <Checkbox
              id="hipaaHealthPlan"
              label="Health plan beneficiary number"
              checked={formData.hipaaIdentifiers.healthPlanNumber}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'healthPlanNumber', checked)}
            />
            <Checkbox
              id="hipaaRadiology"
              label="Radiology Imaging Data (including Accession Numbers)"
              checked={formData.hipaaIdentifiers.radiologyImaging}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'radiologyImaging', checked)}
            />
            <Checkbox
              id="hipaaAccount"
              label="Account number"
              checked={formData.hipaaIdentifiers.accountNumber}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'accountNumber', checked)}
            />
            <Checkbox
              id="hipaaCertificate"
              label="Certificate/license number"
              checked={formData.hipaaIdentifiers.certificateLicense}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'certificateLicense', checked)}
            />
            <Checkbox
              id="hipaaVehicle"
              label="Any vehicle or other device serial"
              checked={formData.hipaaIdentifiers.vehicleSerial}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'vehicleSerial', checked)}
            />
            <Checkbox
              id="hipaaDevice"
              label="Device identifiers or serial numbers"
              checked={formData.hipaaIdentifiers.deviceIdentifiers}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'deviceIdentifiers', checked)}
            />
            <Checkbox
              id="hipaaURL"
              label="Web URL"
              checked={formData.hipaaIdentifiers.webUrl}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'webUrl', checked)}
            />
            <Checkbox
              id="hipaaIP"
              label="Internet protocol (IP) address"
              checked={formData.hipaaIdentifiers.ipAddress}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'ipAddress', checked)}
            />
            <Checkbox
              id="hipaaFingerVoice"
              label="Finger or voice prints"
              checked={formData.hipaaIdentifiers.fingerVoicePrints}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'fingerVoicePrints', checked)}
            />
            <Checkbox
              id="hipaaPhotographic"
              label="Photographic images"
              checked={formData.hipaaIdentifiers.photographicImages}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'photographicImages', checked)}
            />
          </div>

          <div className="mt-3">
            <Checkbox
              id="hipaaOther"
              label="Other: Any characteristic that would uniquely identify the individual"
              checked={formData.hipaaIdentifiers.other}
              onChange={(checked) => updateNestedField('hipaaIdentifiers', 'other', checked)}
            />
            {formData.hipaaIdentifiers.other && (
              <div className="ml-6 mt-2">
                <TextInput
                  id="hipaaOtherDescription"
                  label="Specify (e.g., CoPath Accession Number)"
                  value={formData.hipaaIdentifiers.otherDescription}
                  onChange={(value) => updateNestedField('hipaaIdentifiers', 'otherDescription', value)}
                />
              </div>
            )}
          </div>

          <div className="mt-6">
            <p className="form-label">Attestations</p>
            <p className="help-text mb-3">
              Please attest to all of the below statements by checking the boxes next to them. If any of the statements are NOT true, complete the HIPAA Request for Waiver Form (HRP-600).
            </p>
            <div className="space-y-2">
              <Checkbox
                id="hipaaPrivacy"
                label="Policies and procedures relating to privacy and confidentiality will be used to protect identifiers from improper use and disclosure."
                checked={formData.hipaaAttestations.privacyPolicies}
                onChange={(checked) => updateNestedField('hipaaAttestations', 'privacyPolicies', checked)}
              />
              <Checkbox
                id="hipaaLimitedAccess"
                label="Access to identifiers will be limited to only individuals who need to know the information."
                checked={formData.hipaaAttestations.limitedAccess}
                onChange={(checked) => updateNestedField('hipaaAttestations', 'limitedAccess', checked)}
              />
              <Checkbox
                id="hipaaDestroyed"
                label="Identifiers will be destroyed with the study records, as defined by federal, state, and/or local laws and regulations."
                checked={formData.hipaaAttestations.identifiersDestroyed}
                onChange={(checked) => updateNestedField('hipaaAttestations', 'identifiersDestroyed', checked)}
              />
              <Checkbox
                id="hipaaNoReuse"
                label="I attest that protected health information (PHI) collected for purposes of this research study will not be reused or disclosed to any other person or entity, except (i) as required by law, (ii) for authorized oversight of the research study, or (iii) other research for which a waiver of HIPAA Authorization has been obtained or as otherwise permitted under 45 CFR 164.512."
                checked={formData.hipaaAttestations.noReuse}
                onChange={(checked) => updateNestedField('hipaaAttestations', 'noReuse', checked)}
              />
              <Checkbox
                id="hipaaMinimum"
                label="The PHI described above is the minimum necessary to achieve the goals of the research."
                checked={formData.hipaaAttestations.minimumNecessary}
                onChange={(checked) => updateNestedField('hipaaAttestations', 'minimumNecessary', checked)}
              />
            </div>
          </div>

          <TextArea
            id="phiNecessityExplanation"
            label="Describe why patient identifying information is needed to complete this research."
            value={formData.phiNecessityExplanation}
            onChange={(value) => updateField('phiNecessityExplanation', value)}
            rows={4}
          />

          <TextArea
            id="phiSharingDetails"
            label="If protected health information (PHI) will be shared outside of UH, detail how this will be accomplished including limitations of physical or electronic access to the information and other protections."
            value={formData.phiSharingDetails}
            onChange={(value) => updateField('phiSharingDetails', value)}
            rows={4}
            helpText="Note: Please refer to section 18.1 for a list of identifiers."
          />

          <RadioGroup
            id="phiAccessReason"
            label="Choose the primary reason why the study could not be completed without access to and the use of protected health information."
            value={formData.phiAccessReason}
            onChange={(value) => updateField('phiAccessReason', value as IRBFormData['phiAccessReason'])}
            options={[
              { value: 'completedCare', label: 'Study relates to completed care only.' },
              { value: 'sampleSize', label: 'Sample size is so large or small that including only those samples/records/data for which Authorization can be obtained would prohibit conclusions to be drawn or bias the sample such that conclusions would be skewed.' },
              { value: 'subjectsUnavailable', label: 'Subjects for whom records will be reviewed will not be available to come to the study site to sign an Authorization.' },
              { value: 'additionalRisks', label: 'A possibility exists of creating additional risks to privacy by linking otherwise de-identified data with nominal identifiers in order to contact individuals to seek Authorization.' },
              { value: 'other', label: 'Other' },
            ]}
          />

          {formData.phiAccessReason === 'other' && (
            <div className="ml-6">
              <TextInput
                id="phiAccessReasonOther"
                label="Specify"
                value={formData.phiAccessReasonOther}
                onChange={(value) => updateField('phiAccessReasonOther', value)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
