import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createRentalAgreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agreementId: {
      displayName: 'AgreementId';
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
    goodsDescription: {
      displayName: 'GoodsDescription';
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
    isRentToOwn: {
      displayName: 'IsRentToOwn';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monthlyPayment: {
      displayName: 'MonthlyPayment';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    renterName: {
      displayName: 'RenterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    termMonths: {
      displayName: 'TermMonths';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Create a new rental agreement record for household goods, capturing renter details, payment terms, and rent-to-own status.
   */
  export interface Params {
    readonly agreementId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly goodsDescription: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRentToOwn?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monthlyPayment: ActionParam.PrimitiveType<'double'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly renterName: ActionParam.PrimitiveType<'string'>;

    readonly signedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly termMonths?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new rental agreement record for household goods, capturing renter details, payment terms, and rent-to-own status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createRentalAgreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createRentalAgreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new rental agreement record for household goods, capturing renter details, payment terms, and rent-to-own status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agreementId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} goodsDescription
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRentToOwn]
 * @param {ActionParam.PrimitiveType<"double">} monthlyPayment
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} renterName
 * @param {ActionParam.PrimitiveType<"timestamp">} [signedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [termMonths]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createRentalAgreement extends ActionDefinition<createRentalAgreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createRentalAgreement';
    description: 'Create a new rental agreement record for household goods, capturing renter details, payment terms, and rent-to-own status.';
    displayName: 'Create Rental Agreement';
    modifiedEntities: {
      RentalAgreement: {
        created: true;
        modified: false;
      };
    };
    parameters: createRentalAgreement.ParamsDefinition;
    rid: 'ri.action.create-rental-agreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-rental-agreement';

    signatures: createRentalAgreement.Signatures;
  };
  apiName: 'createRentalAgreement';
  type: 'action';
  unsanitizedApiName: 'create-rental-agreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const createRentalAgreement: createRentalAgreement = {
  apiName: 'createRentalAgreement',
  type: 'action',
  unsanitizedApiName: 'create-rental-agreement',
  osdkMetadata: $osdkMetadata,
};
