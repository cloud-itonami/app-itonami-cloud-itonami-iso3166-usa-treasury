import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordRegulatoryAbsence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cfrTitle: {
      displayName: 'CfrTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: true;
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
    searchedTerm: {
      displayName: 'SearchedTerm';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Document a verified absence of a CFR section or requirement, including the searched term and confidence level.
   */
  export interface Params {
    readonly cfrTitle: ActionParam.PrimitiveType<'string'>;

    readonly confidenceLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly searchedTerm: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Document a verified absence of a CFR section or requirement, including the searched term and confidence level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordRegulatoryAbsence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordRegulatoryAbsence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Document a verified absence of a CFR section or requirement, including the searched term and confidence level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cfrTitle
 * @param {ActionParam.PrimitiveType<"double">} [confidenceLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} searchedTerm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationDate
 */
export interface recordRegulatoryAbsence extends ActionDefinition<recordRegulatoryAbsence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordRegulatoryAbsence';
    description: 'Document a verified absence of a CFR section or requirement, including the searched term and confidence level.';
    displayName: 'Record Regulatory Absence';
    modifiedEntities: {
      AbsenceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordRegulatoryAbsence.ParamsDefinition;
    rid: 'ri.action.record-regulatory-absence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-regulatory-absence';

    signatures: recordRegulatoryAbsence.Signatures;
  };
  apiName: 'recordRegulatoryAbsence';
  type: 'action';
  unsanitizedApiName: 'record-regulatory-absence';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordRegulatoryAbsence: recordRegulatoryAbsence = {
  apiName: 'recordRegulatoryAbsence',
  type: 'action',
  unsanitizedApiName: 'record-regulatory-absence',
  osdkMetadata: $osdkMetadata,
};
