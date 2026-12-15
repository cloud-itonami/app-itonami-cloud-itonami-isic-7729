import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CostDisclosure } from './CostDisclosure.js';
import type { DeliveryRecord } from './DeliveryRecord.js';
import type { ReconciliationRecord } from './ReconciliationRecord.js';
import type { OperatorProfile } from './OperatorProfile.js';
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

export namespace RentalAgreement {
  export type PropertyKeys =
    | 'agreementId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'goodsDescription'
    | 'governanceStatus'
    | 'isRentToOwn'
    | 'monthlyPayment'
    | 'operatorId'
    | 'renterName'
    | 'signedAt'
    | 'termMonths'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deliveries: DeliveryRecord.ObjectSet;
    readonly disclosures: CostDisclosure.ObjectSet;
    readonly operator: $SingleLinkAccessor<OperatorProfile>;
    readonly reconciliations: ReconciliationRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgreementId'
     */
    readonly agreementId: $PropType['string'];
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
     *   display name: 'GoodsDescription'
     */
    readonly goodsDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRentToOwn'
     */
    readonly isRentToOwn: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MonthlyPayment'
     */
    readonly monthlyPayment: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RenterName'
     */
    readonly renterName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignedAt'
     */
    readonly signedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TermMonths'
     */
    readonly termMonths: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RentalAgreement, RentalAgreement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RentalAgreement.Props = keyof RentalAgreement.Props,
  > = $Osdk.Instance<RentalAgreement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RentalAgreement.Props = keyof RentalAgreement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RentalAgreement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RentalAgreement';
  primaryKeyApiName: 'agreementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RentalAgreement.ObjectSet;
    props: RentalAgreement.Props;
    linksType: RentalAgreement.Links;
    strictProps: RentalAgreement.StrictProps;
    requiredProps: 'agreementId';
    apiName: 'RentalAgreement';
    description: 'A rent-to-own or lease agreement for household goods between the rental operator and the renter.';
    displayName: 'Rental Agreement';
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
      deliveries: $ObjectMetadata.Link<DeliveryRecord, true>;
      disclosures: $ObjectMetadata.Link<CostDisclosure, true>;
      operator: $ObjectMetadata.Link<OperatorProfile, false>;
      reconciliations: $ObjectMetadata.Link<ReconciliationRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'agreementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgreementId'
       */
      agreementId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GoodsDescription'
       */
      goodsDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRentToOwn'
       */
      isRentToOwn: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MonthlyPayment'
       */
      monthlyPayment: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RenterName'
       */
      renterName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignedAt'
       */
      signedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TermMonths'
       */
      termMonths: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.RentalAgreement';
    status: 'ACTIVE';
    titleProperty: 'agreementId';
    type: 'object';
    visibility: undefined;
  };
}

export const RentalAgreement = {
  type: 'object',
  apiName: 'RentalAgreement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'agreementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RentalAgreement',
  },
} satisfies RentalAgreement & { internalDoNotUseMetadata: { rid: string } } as RentalAgreement;
