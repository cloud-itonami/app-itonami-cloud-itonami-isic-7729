import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performConditionInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    damageAssessment: {
      displayName: 'DamageAssessment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deliveryId: {
      displayName: 'DeliveryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectedAt: {
      displayName: 'InspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wearAndTearScore: {
      displayName: 'WearAndTearScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Execute a robotics-assisted condition inspection on household goods and record findings.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly damageAssessment: ActionParam.PrimitiveType<'string'>;

    readonly deliveryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wearAndTearScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a robotics-assisted condition inspection on household goods and record findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performConditionInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performConditionInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a robotics-assisted condition inspection on household goods and record findings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} damageAssessment
 * @param {ActionParam.PrimitiveType<"string">} [deliveryId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} wearAndTearScore
 */
export interface performConditionInspection extends ActionDefinition<performConditionInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performConditionInspection';
    description: 'Execute a robotics-assisted condition inspection on household goods and record findings.';
    displayName: 'Perform Condition Inspection';
    modifiedEntities: {
      ConditionInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: performConditionInspection.ParamsDefinition;
    rid: 'ri.action.perform-condition-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-condition-inspection';

    signatures: performConditionInspection.Signatures;
  };
  apiName: 'performConditionInspection';
  type: 'action';
  unsanitizedApiName: 'perform-condition-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const performConditionInspection: performConditionInspection = {
  apiName: 'performConditionInspection',
  type: 'action',
  unsanitizedApiName: 'perform-condition-inspection',
  osdkMetadata: $osdkMetadata,
};
