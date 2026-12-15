import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateAgencyProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    headRole: {
      displayName: 'HeadRole';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    hqAddress: {
      displayName: 'HqAddress';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    hqPhone: {
      displayName: 'HqPhone';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    officialUrl: {
      displayName: 'OfficialUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentCode: {
      displayName: 'ParentCode';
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
   * Refresh the Treasury agency profile metadata including official URL, contact details, and head role.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headRole?: ActionParam.PrimitiveType<'string'> | null;

    readonly hqAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly hqPhone?: ActionParam.PrimitiveType<'string'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly officialUrl: ActionParam.PrimitiveType<'string'>;

    readonly parentCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refresh the Treasury agency profile metadata including official URL, contact details, and head role.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateAgencyProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateAgencyProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Refresh the Treasury agency profile metadata including official URL, contact details, and head role.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [headRole]
 * @param {ActionParam.PrimitiveType<"string">} [hqAddress]
 * @param {ActionParam.PrimitiveType<"string">} [hqPhone]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} officialUrl
 * @param {ActionParam.PrimitiveType<"string">} parentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateAgencyProfile extends ActionDefinition<updateAgencyProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateAgencyProfile';
    description: 'Refresh the Treasury agency profile metadata including official URL, contact details, and head role.';
    displayName: 'Update Agency Profile';
    modifiedEntities: {
      TreasuryAgencyProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateAgencyProfile.ParamsDefinition;
    rid: 'ri.action.update-agency-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-agency-profile';

    signatures: updateAgencyProfile.Signatures;
  };
  apiName: 'updateAgencyProfile';
  type: 'action';
  unsanitizedApiName: 'update-agency-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateAgencyProfile: updateAgencyProfile = {
  apiName: 'updateAgencyProfile',
  type: 'action',
  unsanitizedApiName: 'update-agency-profile',
  osdkMetadata: $osdkMetadata,
};
