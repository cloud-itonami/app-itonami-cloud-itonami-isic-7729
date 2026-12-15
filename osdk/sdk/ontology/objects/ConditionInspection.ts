import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DeliveryRecord } from './DeliveryRecord.js';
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

export namespace ConditionInspection {
  export type PropertyKeys =
    | 'createdAt'
    | 'damageAssessment'
    | 'deliveryId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'inspectedAt'
    | 'inspectionId'
    | 'robotId'
    | 'updatedAt'
    | 'validationDigest'
    | 'wearAndTearScore';

  export interface Links {
    readonly delivery: $SingleLinkAccessor<DeliveryRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DamageAssessment'
     */
    readonly damageAssessment: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryId'
     */
    readonly deliveryId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectedAt'
     */
    readonly inspectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionId'
     */
    readonly inspectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WearAndTearScore'
     */
    readonly wearAndTearScore: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ConditionInspection, ConditionInspection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConditionInspection.Props = keyof ConditionInspection.Props,
  > = $Osdk.Instance<ConditionInspection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConditionInspection.Props = keyof ConditionInspection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConditionInspection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConditionInspection';
  primaryKeyApiName: 'inspectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConditionInspection.ObjectSet;
    props: ConditionInspection.Props;
    linksType: ConditionInspection.Links;
    strictProps: ConditionInspection.StrictProps;
    requiredProps: 'inspectionId';
    apiName: 'ConditionInspection';
    description: 'Robotics-assisted condition inspection of household goods at pickup or during the rental term.';
    displayName: 'Condition Inspection';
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
      delivery: $ObjectMetadata.Link<DeliveryRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'inspectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DamageAssessment'
       */
      damageAssessment: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryId'
       */
      deliveryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectedAt'
       */
      inspectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionId'
       */
      inspectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WearAndTearScore'
       */
      wearAndTearScore: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ConditionInspection';
    status: 'ACTIVE';
    titleProperty: 'inspectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConditionInspection = {
  type: 'object',
  apiName: 'ConditionInspection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'inspectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConditionInspection',
  },
} satisfies ConditionInspection & { internalDoNotUseMetadata: { rid: string } } as ConditionInspection;
