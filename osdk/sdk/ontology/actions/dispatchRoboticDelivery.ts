import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRoboticDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementId: {
      displayName: 'AgreementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conditionAtDelivery: {
      displayName: 'ConditionAtDelivery';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deliveryAddress: {
      displayName: 'DeliveryAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deliveryId: {
      displayName: 'DeliveryId';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Dispatch a robotics unit to deliver household goods and record the delivery outcome.
   */
  export interface Params {
    readonly agreementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly conditionAtDelivery: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deliveryAddress: ActionParam.PrimitiveType<'string'>;

    readonly deliveryId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch a robotics unit to deliver household goods and record the delivery outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRoboticDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRoboticDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch a robotics unit to deliver household goods and record the delivery outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [agreementId]
 * @param {ActionParam.PrimitiveType<"string">} conditionAtDelivery
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"string">} deliveryAddress
 * @param {ActionParam.PrimitiveType<"string">} deliveryId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRoboticDelivery extends ActionDefinition<dispatchRoboticDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRoboticDelivery';
    description: 'Dispatch a robotics unit to deliver household goods and record the delivery outcome.';
    displayName: 'Dispatch Robotic Delivery';
    modifiedEntities: {
      DeliveryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRoboticDelivery.ParamsDefinition;
    rid: 'ri.action.dispatch-robotic-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robotic-delivery';

    signatures: dispatchRoboticDelivery.Signatures;
  };
  apiName: 'dispatchRoboticDelivery';
  type: 'action';
  unsanitizedApiName: 'dispatch-robotic-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRoboticDelivery: dispatchRoboticDelivery = {
  apiName: 'dispatchRoboticDelivery',
  type: 'action',
  unsanitizedApiName: 'dispatch-robotic-delivery',
  osdkMetadata: $osdkMetadata,
};
