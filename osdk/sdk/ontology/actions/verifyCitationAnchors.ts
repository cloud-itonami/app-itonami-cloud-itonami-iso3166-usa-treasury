import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCitationAnchors {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allPassed: {
      displayName: 'AllPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    anchorsChecked: {
      displayName: 'AnchorsChecked';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    anchorsFailed: {
      displayName: 'AnchorsFailed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    anchorsPassed: {
      displayName: 'AnchorsPassed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Trigger a live re-fetch of all regulatory anchors against the eCFR API and create a new CitationVerification record with pass/fail results.
   */
  export interface Params {
    readonly allPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly anchorsChecked: ActionParam.PrimitiveType<'integer'>;

    readonly anchorsFailed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly anchorsPassed: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly runTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a live re-fetch of all regulatory anchors against the eCFR API and create a new CitationVerification record with pass/fail results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCitationAnchors.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCitationAnchors.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a live re-fetch of all regulatory anchors against the eCFR API and create a new CitationVerification record with pass/fail results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allPassed]
 * @param {ActionParam.PrimitiveType<"integer">} anchorsChecked
 * @param {ActionParam.PrimitiveType<"integer">} [anchorsFailed]
 * @param {ActionParam.PrimitiveType<"integer">} anchorsPassed
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} runTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCitationAnchors extends ActionDefinition<verifyCitationAnchors.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCitationAnchors';
    description: 'Trigger a live re-fetch of all regulatory anchors against the eCFR API and create a new CitationVerification record with pass/fail results.';
    displayName: 'Verify Citation Anchors';
    modifiedEntities: {
      CitationVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCitationAnchors.ParamsDefinition;
    rid: 'ri.action.verify-citation-anchors';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-citation-anchors';

    signatures: verifyCitationAnchors.Signatures;
  };
  apiName: 'verifyCitationAnchors';
  type: 'action';
  unsanitizedApiName: 'verify-citation-anchors';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCitationAnchors: verifyCitationAnchors = {
  apiName: 'verifyCitationAnchors',
  type: 'action',
  unsanitizedApiName: 'verify-citation-anchors',
  osdkMetadata: $osdkMetadata,
};
