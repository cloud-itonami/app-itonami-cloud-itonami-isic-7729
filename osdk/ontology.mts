import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7729 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRentalAgreement = defineObject({
  apiName: "RentalAgreement",
  displayName: "Rental Agreement",
  pluralDisplayName: "Rental Agreements",
  description: "A rent-to-own or lease agreement for household goods between the rental operator and the renter.",
  primaryKeyPropertyApiName: "agreementId",
  titlePropertyApiName: "agreementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agreementId: str(),
    renterName: str(),
    goodsDescription: str(),
    monthlyPayment: dbl(),
    termMonths: int(),
    isRentToOwn: bool(),
    signedAt: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCostDisclosure = defineObject({
  apiName: "CostDisclosure",
  displayName: "Total Cost of Ownership Disclosure",
  pluralDisplayName: "Total Cost of Ownership Disclosures",
  description: "Regulatory disclosure document detailing the total cost of ownership for a rental agreement.",
  primaryKeyPropertyApiName: "disclosureId",
  titlePropertyApiName: "disclosureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disclosureId: str(),
    totalCost: dbl(),
    lateFeePolicy: str(),
    earlyTerminationPenalty: dbl(),
    disclosedAt: ts(),
    agreementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRecord = defineObject({
  apiName: "DeliveryRecord",
  displayName: "Delivery Record",
  pluralDisplayName: "Delivery Records",
  description: "Record of a robotics-assisted delivery of household goods to the renter.",
  primaryKeyPropertyApiName: "deliveryId",
  titlePropertyApiName: "deliveryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deliveryId: str(),
    robotId: str(),
    deliveryAddress: str(),
    conditionAtDelivery: str(),
    deliveredAt: ts(),
    agreementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConditionInspection = defineObject({
  apiName: "ConditionInspection",
  displayName: "Condition Inspection",
  pluralDisplayName: "Condition Inspections",
  description: "Robotics-assisted condition inspection of household goods at pickup or during the rental term.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    robotId: str(),
    damageAssessment: str(),
    wearAndTearScore: dbl(),
    inspectedAt: ts(),
    deliveryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReconciliationRecord = defineObject({
  apiName: "ReconciliationRecord",
  displayName: "Reconciliation Record",
  pluralDisplayName: "Reconciliation Records",
  description: "Financial reconciliation record tracking payments, fees, and settlement for a rental agreement.",
  primaryKeyPropertyApiName: "reconciliationId",
  titlePropertyApiName: "reconciliationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reconciliationId: str(),
    amountPaid: dbl(),
    amountOutstanding: dbl(),
    feesApplied: dbl(),
    settledAt: ts(),
    agreementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "Profile of the qualified operator who manages rental operations and compliance for the rent-to-own company.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    licenseNumber: str(),
    activeAgreements: int(),
    certifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgreementHasDisclosure = defineLink({
  apiName: "agreementHasDisclosure",
  one: {
    object: objRentalAgreement,
    metadata: {
      apiName: "disclosures",
      displayName: "disclosures",
      pluralDisplayName: "disclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCostDisclosure,
    metadata: {
      apiName: "agreement",
      displayName: "agreement",
      pluralDisplayName: "agreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "agreementId",
});

export const linkAgreementHasDelivery = defineLink({
  apiName: "agreementHasDelivery",
  one: {
    object: objRentalAgreement,
    metadata: {
      apiName: "deliveries",
      displayName: "deliveries",
      pluralDisplayName: "deliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "agreement",
      displayName: "agreement",
      pluralDisplayName: "agreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "agreementId",
});

export const linkDeliveryHasInspection = defineLink({
  apiName: "deliveryHasInspection",
  one: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConditionInspection,
    metadata: {
      apiName: "delivery",
      displayName: "delivery",
      pluralDisplayName: "delivery",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deliveryId",
});

export const linkAgreementHasReconciliation = defineLink({
  apiName: "agreementHasReconciliation",
  one: {
    object: objRentalAgreement,
    metadata: {
      apiName: "reconciliations",
      displayName: "reconciliations",
      pluralDisplayName: "reconciliations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconciliationRecord,
    metadata: {
      apiName: "agreement",
      displayName: "agreement",
      pluralDisplayName: "agreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "agreementId",
});

export const linkOperatorManagesAgreement = defineLink({
  apiName: "operatorManagesAgreement",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "managedAgreements",
      displayName: "managedAgreements",
      pluralDisplayName: "managedAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRentalAgreement,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionCreateRentalAgreement = defineCreateObjectAction({
  objectType: objRentalAgreement,
  apiName: "create-rental-agreement",
  displayName: "Create Rental Agreement",
  description: "Create a new rental agreement record for household goods, capturing renter details, payment terms, and rent-to-own status.",
  status: "active",
  parameterConfiguration: {
    agreementId: reqStr(),
    renterName: reqStr(),
    goodsDescription: reqStr(),
    monthlyPayment: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCostDisclosure = defineCreateObjectAction({
  objectType: objCostDisclosure,
  apiName: "issue-cost-disclosure",
  displayName: "Issue Cost Disclosure",
  description: "Generate and issue a total cost of ownership disclosure document linked to a rental agreement.",
  status: "active",
  parameterConfiguration: {
    disclosureId: reqStr(),
    totalCost: reqDbl(),
    lateFeePolicy: reqStr(),
    earlyTerminationPenalty: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRoboticDelivery = defineCreateObjectAction({
  objectType: objDeliveryRecord,
  apiName: "dispatch-robotic-delivery",
  displayName: "Dispatch Robotic Delivery",
  description: "Dispatch a robotics unit to deliver household goods and record the delivery outcome.",
  status: "active",
  parameterConfiguration: {
    deliveryId: reqStr(),
    robotId: reqStr(),
    deliveryAddress: reqStr(),
    conditionAtDelivery: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformConditionInspection = defineCreateObjectAction({
  objectType: objConditionInspection,
  apiName: "perform-condition-inspection",
  displayName: "Perform Condition Inspection",
  description: "Execute a robotics-assisted condition inspection on household goods and record findings.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    robotId: reqStr(),
    damageAssessment: reqStr(),
    wearAndTearScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleReconciliation = defineCreateObjectAction({
  objectType: objReconciliationRecord,
  apiName: "settle-reconciliation",
  displayName: "Settle Reconciliation",
  description: "Settle a financial reconciliation record by confirming payments, fees, and outstanding balances.",
  status: "active",
  parameterConfiguration: {
    reconciliationId: reqStr(),
    amountPaid: reqDbl(),
    amountOutstanding: reqDbl(),
    feesApplied: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyOperator = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "certify-operator",
  displayName: "Certify Operator",
  description: "Certify a qualified operator to manage rental operations and compliance for the rent-to-own company.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    activeAgreements: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
