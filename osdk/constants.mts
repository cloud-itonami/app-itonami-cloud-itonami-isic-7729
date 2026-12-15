export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7729" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-772-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.householdgoodsrentalops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7729" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Household Goods Rental Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7729 — renting and leasing of personal and household goods under rent-to-own arrangements, covering rental agreements, cost disclosures, robotics-assisted delivery and conditio" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/household-goods-rental-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RentalAgreement": "agreementId",
  "CostDisclosure": "disclosureId",
  "DeliveryRecord": "deliveryId",
  "ConditionInspection": "inspectionId",
  "ReconciliationRecord": "reconciliationId",
  "OperatorProfile": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "create-rental-agreement": {
    "objectType": "RentalAgreement",
    "primaryKey": "agreementId"
  },
  "issue-cost-disclosure": {
    "objectType": "CostDisclosure",
    "primaryKey": "disclosureId"
  },
  "dispatch-robotic-delivery": {
    "objectType": "DeliveryRecord",
    "primaryKey": "deliveryId"
  },
  "perform-condition-inspection": {
    "objectType": "ConditionInspection",
    "primaryKey": "inspectionId"
  },
  "settle-reconciliation": {
    "objectType": "ReconciliationRecord",
    "primaryKey": "reconciliationId"
  },
  "certify-operator": {
    "objectType": "OperatorProfile",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
