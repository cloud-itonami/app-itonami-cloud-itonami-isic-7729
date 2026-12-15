import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RentalAgreement } from './RentalAgreement.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ReconciliationRecord {
  export type PropertyKeys =
    | 'agreementId'
    | 'amountOutstanding'
    | 'amountPaid'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'feesApplied'
    | 'governanceStatus'
    | 'reconciliationId'
    | 'settledAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly agreement: $SingleLinkAccessor<RentalAgreement>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgreementId'
     */
    readonly agreementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AmountOutstanding'
     */
    readonly amountOutstanding: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AmountPaid'
     */
    readonly amountPaid: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeesApplied'
     */
    readonly feesApplied: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReconciliationId'
     */
    readonly reconciliationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SettledAt'
     */
    readonly settledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ReconciliationRecord, ReconciliationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReconciliationRecord.Props = keyof ReconciliationRecord.Props,
  > = $Osdk.Instance<ReconciliationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReconciliationRecord.Props = keyof ReconciliationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReconciliationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReconciliationRecord';
  primaryKeyApiName: 'reconciliationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReconciliationRecord.ObjectSet;
    props: ReconciliationRecord.Props;
    linksType: ReconciliationRecord.Links;
    strictProps: ReconciliationRecord.StrictProps;
    requiredProps: 'reconciliationId';
    apiName: 'ReconciliationRecord';
    description: 'Financial reconciliation record tracking payments, fees, and settlement for a rental agreement.';
    displayName: 'Reconciliation Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      agreement: $ObjectMetadata.Link<RentalAgreement, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reconciliationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgreementId'
       */
      agreementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AmountOutstanding'
       */
      amountOutstanding: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AmountPaid'
       */
      amountPaid: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeesApplied'
       */
      feesApplied: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReconciliationId'
       */
      reconciliationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettledAt'
       */
      settledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ReconciliationRecord';
    status: 'ACTIVE';
    titleProperty: 'reconciliationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReconciliationRecord = {
  type: 'object',
  apiName: 'ReconciliationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reconciliationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReconciliationRecord',
  },
} satisfies ReconciliationRecord & { internalDoNotUseMetadata: { rid: string } } as ReconciliationRecord;
