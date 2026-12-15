import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleReconciliation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementId: {
      displayName: 'AgreementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    amountOutstanding: {
      displayName: 'AmountOutstanding';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    amountPaid: {
      displayName: 'AmountPaid';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    feesApplied: {
      displayName: 'FeesApplied';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reconciliationId: {
      displayName: 'ReconciliationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Settle a financial reconciliation record by confirming payments, fees, and outstanding balances.
   */
  export interface Params {
    readonly agreementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly amountOutstanding: ActionParam.PrimitiveType<'double'>;

    readonly amountPaid: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feesApplied: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reconciliationId: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Settle a financial reconciliation record by confirming payments, fees, and outstanding balances.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleReconciliation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleReconciliation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Settle a financial reconciliation record by confirming payments, fees, and outstanding balances.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [agreementId]
 * @param {ActionParam.PrimitiveType<"double">} amountOutstanding
 * @param {ActionParam.PrimitiveType<"double">} amountPaid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} feesApplied
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} reconciliationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleReconciliation extends ActionDefinition<settleReconciliation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleReconciliation';
    description: 'Settle a financial reconciliation record by confirming payments, fees, and outstanding balances.';
    displayName: 'Settle Reconciliation';
    modifiedEntities: {
      ReconciliationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: settleReconciliation.ParamsDefinition;
    rid: 'ri.action.settle-reconciliation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-reconciliation';

    signatures: settleReconciliation.Signatures;
  };
  apiName: 'settleReconciliation';
  type: 'action';
  unsanitizedApiName: 'settle-reconciliation';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleReconciliation: settleReconciliation = {
  apiName: 'settleReconciliation',
  type: 'action',
  unsanitizedApiName: 'settle-reconciliation',
  osdkMetadata: $osdkMetadata,
};
