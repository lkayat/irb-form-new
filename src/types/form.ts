// TypeScript types for IRB Form data

export interface PersonInfo {
  name: string;
  department: string;
  phone: string;
  email: string;
}

export interface InclusionExclusionCriteria {
  items: string[];
}

export interface IRBFormData {
  // Section 1: Basic Information
  protocolTitle: string;
  principalInvestigator: PersonInfo;
  facultyAdvisorNA: boolean;
  facultyAdvisor: PersonInfo;
  versionNumberOrDate: string;

  // Section 2: Study Classification
  protocolOrigin: 'investigator' | 'industry' | 'other' | '';
  protocolOriginOther: string;
  disapprovedByOtherIRB: boolean | null;
  multiSiteStudy: boolean | null;
  cancerTissueResearch: boolean | null;
  prmcNumber: string;
  studyTypeDataChart: boolean;
  studyTypeSpecimen: boolean;
  specimenTypes: string;
  geneticAnalysis: boolean | null;

  // Section 3: Study Details
  objectives: string;
  background: string;
  references: string;

  // Section 4: Inclusion/Exclusion Criteria
  dateRangeFrom: string;
  dateRangeTo: string;
  isProspective: boolean;
  dateRangeOther: boolean;
  dateRangeOtherExplanation: string;
  inclusionCriteria: string[];
  exclusionCriteria: string[];

  // Section 5: Data Collection
  nonIdentifiableDataElements: string;
  dataAnalysisPlan: string;
  numberOfIndividuals: string;

  // Section 6: Data Sources
  dataFromInvestigatorDept: boolean;
  dataFromOtherDepts: boolean;
  dataFromOtherDeptsNames: string;
  dataFromRegistry: boolean;
  dataFromRegistryIRBNumber: string;
  consentAttestation: boolean;
  discardedSpecimens: boolean;
  discardedSpecimensExplanation: string;
  dataSourceOther: boolean;
  dataSourceOtherExplanation: string;

  // Section 7: Confidentiality & Security
  storageREDCap: boolean;
  storageSecureNetwork: boolean;
  storageEncryptedDevice: boolean;
  storageEncryptedDeviceType: string;
  storageSRE: boolean;
  storageOnCore: boolean;
  storagePACS: boolean;
  storageOther: boolean;
  storageOtherExplanation: string;
  multipleStorageExplanation: string;
  specimenStorageLocation: string;
  specimenLabeling: 'directlyLinked' | 'linkedThroughCode' | 'fullyDeidentified' | 'other' | '';
  specimenLabelingOther: string;
  paperDocumentsLocation: string;
  paperDocumentsNA: boolean;

  // Section 8: Data Sharing
  dataSharingDestination: 'notShared' | 'cwruUhOnly' | 'specimensCwruUhOnly' | 'outsideUH' | '';
  dataSharingRecipient: string;
  dataSharingPlan: string;
  dataTypePHI: boolean;
  dataTypeDeidentified: boolean;
  dataTypeLimitedDataSet: boolean;
  dataRetentionExplanation: string;

  // Section 9: Registry/Repository (Optional)
  registryAttestation: boolean;
  registryReleaseProcedures: string;

  // Section 10: HIPAA Waiver
  hipaaNA: boolean;
  hipaaIdentifiers: {
    name: boolean;
    address: boolean;
    dates: boolean;
    telephone: boolean;
    fax: boolean;
    email: boolean;
    ssn: boolean;
    mrn: boolean;
    healthPlanNumber: boolean;
    radiologyImaging: boolean;
    accountNumber: boolean;
    certificateLicense: boolean;
    vehicleSerial: boolean;
    deviceIdentifiers: boolean;
    webUrl: boolean;
    ipAddress: boolean;
    fingerVoicePrints: boolean;
    photographicImages: boolean;
    other: boolean;
    otherDescription: string;
  };
  hipaaAttestations: {
    privacyPolicies: boolean;
    limitedAccess: boolean;
    identifiersDestroyed: boolean;
    noReuse: boolean;
    minimumNecessary: boolean;
  };
  phiNecessityExplanation: string;
  phiSharingDetails: string;
  phiAccessReason: 'completedCare' | 'sampleSize' | 'subjectsUnavailable' | 'additionalRisks' | 'other' | '';
  phiAccessReasonOther: string;

  // Section 11: Consent Waiver
  vulnerablePopulationsMinors: boolean;
  vulnerablePopulationsMinorsWaiver: boolean;
  vulnerablePopulationsPrisoners: boolean;
  vulnerablePopulationsNone: boolean;
  requestingWaiverOfConsent: boolean;
  waiverRationale: string;
  minimalRiskExplanation: string;
  rightsWelfareExplanation: string;
  practicabilityExplanation: string;
  postParticipationInfo: string;
  fdaRegulated: string;

  // Section 12: Conflict of Interest
  hasConflictOfInterest: boolean | null;
  conflictOfInterestExplanation: string;
}

export const defaultFormData: IRBFormData = {
  // Section 1
  protocolTitle: '',
  principalInvestigator: { name: '', department: '', phone: '', email: '' },
  facultyAdvisorNA: false,
  facultyAdvisor: { name: '', department: '', phone: '', email: '' },
  versionNumberOrDate: '',

  // Section 2
  protocolOrigin: '',
  protocolOriginOther: '',
  disapprovedByOtherIRB: null,
  multiSiteStudy: null,
  cancerTissueResearch: null,
  prmcNumber: '',
  studyTypeDataChart: false,
  studyTypeSpecimen: false,
  specimenTypes: '',
  geneticAnalysis: null,

  // Section 3
  objectives: '',
  background: '',
  references: '',

  // Section 4
  dateRangeFrom: '',
  dateRangeTo: '',
  isProspective: false,
  dateRangeOther: false,
  dateRangeOtherExplanation: '',
  inclusionCriteria: ['', '', '', ''],
  exclusionCriteria: ['', '', '', ''],

  // Section 5
  nonIdentifiableDataElements: '',
  dataAnalysisPlan: '',
  numberOfIndividuals: '',

  // Section 6
  dataFromInvestigatorDept: false,
  dataFromOtherDepts: false,
  dataFromOtherDeptsNames: '',
  dataFromRegistry: false,
  dataFromRegistryIRBNumber: '',
  consentAttestation: false,
  discardedSpecimens: false,
  discardedSpecimensExplanation: '',
  dataSourceOther: false,
  dataSourceOtherExplanation: '',

  // Section 7
  storageREDCap: false,
  storageSecureNetwork: false,
  storageEncryptedDevice: false,
  storageEncryptedDeviceType: '',
  storageSRE: false,
  storageOnCore: false,
  storagePACS: false,
  storageOther: false,
  storageOtherExplanation: '',
  multipleStorageExplanation: '',
  specimenStorageLocation: '',
  specimenLabeling: '',
  specimenLabelingOther: '',
  paperDocumentsLocation: '',
  paperDocumentsNA: false,

  // Section 8
  dataSharingDestination: '',
  dataSharingRecipient: '',
  dataSharingPlan: '',
  dataTypePHI: false,
  dataTypeDeidentified: false,
  dataTypeLimitedDataSet: false,
  dataRetentionExplanation: '',

  // Section 9
  registryAttestation: false,
  registryReleaseProcedures: '',

  // Section 10
  hipaaNA: false,
  hipaaIdentifiers: {
    name: false,
    address: false,
    dates: false,
    telephone: false,
    fax: false,
    email: false,
    ssn: false,
    mrn: false,
    healthPlanNumber: false,
    radiologyImaging: false,
    accountNumber: false,
    certificateLicense: false,
    vehicleSerial: false,
    deviceIdentifiers: false,
    webUrl: false,
    ipAddress: false,
    fingerVoicePrints: false,
    photographicImages: false,
    other: false,
    otherDescription: '',
  },
  hipaaAttestations: {
    privacyPolicies: false,
    limitedAccess: false,
    identifiersDestroyed: false,
    noReuse: false,
    minimumNecessary: false,
  },
  phiNecessityExplanation: '',
  phiSharingDetails: '',
  phiAccessReason: '',
  phiAccessReasonOther: '',

  // Section 11
  vulnerablePopulationsMinors: false,
  vulnerablePopulationsMinorsWaiver: false,
  vulnerablePopulationsPrisoners: false,
  vulnerablePopulationsNone: false,
  requestingWaiverOfConsent: false,
  waiverRationale: 'The research could not be conducted without access to identifiable information/specimens because multiple elements critical to the research purpose are needed',
  minimalRiskExplanation: 'This activity will involve no patient contact and will not impact treatment decisions. The research involves no more than minimal risk to subjects because access to the medical record/specimens does not impact subjects\' health outcomes.',
  rightsWelfareExplanation: 'The waiver will not adversely affect the rights and welfare of participants because the only risk is the small risk of loss of confidentiality which will be protected against by rigorous data security measures and by collecting the minimal necessary data and maintaining it in a de-identified manner.',
  practicabilityExplanation: 'The research could not be practicably carried out without the waiver because either the contact information for subjects may be incorrect since patient records may be outdated or potential subjects\' engagement with medical care is relatively brief and/or high acuity. The study results will not impact the care that patients received.',
  postParticipationInfo: 'The patients will not be notified because this study will not impact their care.',
  fdaRegulated: 'No',

  // Section 12
  hasConflictOfInterest: null,
  conflictOfInterestExplanation: '',
};

export type FormSection =
  | 'basicInfo'
  | 'studyClassification'
  | 'studyDetails'
  | 'inclusionExclusion'
  | 'dataCollection'
  | 'dataSources'
  | 'confidentialitySecurity'
  | 'dataSharing'
  | 'registryRepository'
  | 'hipaaWaiver'
  | 'consentWaiver'
  | 'conflictOfInterest'
  | 'reviewDownload';

export const FORM_SECTIONS: { id: FormSection; title: string; shortTitle: string }[] = [
  { id: 'basicInfo', title: 'Basic Information', shortTitle: '1. Basic' },
  { id: 'studyClassification', title: 'Study Classification', shortTitle: '2. Classification' },
  { id: 'studyDetails', title: 'Study Details', shortTitle: '3. Details' },
  { id: 'inclusionExclusion', title: 'Inclusion & Exclusion Criteria', shortTitle: '4. Criteria' },
  { id: 'dataCollection', title: 'Data Collection & Analysis', shortTitle: '5. Data' },
  { id: 'dataSources', title: 'Data Sources', shortTitle: '6. Sources' },
  { id: 'confidentialitySecurity', title: 'Confidentiality & Security', shortTitle: '7. Security' },
  { id: 'dataSharing', title: 'Data Sharing', shortTitle: '8. Sharing' },
  { id: 'registryRepository', title: 'Registry/Repository', shortTitle: '9. Registry' },
  { id: 'hipaaWaiver', title: 'HIPAA Waiver', shortTitle: '10. HIPAA' },
  { id: 'consentWaiver', title: 'Consent Waiver', shortTitle: '11. Consent' },
  { id: 'conflictOfInterest', title: 'Conflict of Interest', shortTitle: '12. COI' },
  { id: 'reviewDownload', title: 'Review & Download', shortTitle: '13. Download' },
];
