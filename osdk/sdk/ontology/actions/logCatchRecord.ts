import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logCatchRecord {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logTimestamp: {
      displayName: 'LogTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityKilograms: {
      displayName: 'QuantityKilograms';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    quotaRemainingTonnes: {
      displayName: 'QuotaRemainingTonnes';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    speciesName: {
      displayName: 'SpeciesName';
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
   * Create a new catch record entry with species, quantity, and quota-tracking data for administrative purposes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityKilograms: ActionParam.PrimitiveType<'double'>;

    readonly quotaRemainingTonnes?: ActionParam.PrimitiveType<'double'> | null;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly speciesName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new catch record entry with species, quantity, and quota-tracking data for administrative purposes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logCatchRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logCatchRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new catch record entry with species, quantity, and quota-tracking data for administrative purposes.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [logTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} quantityKilograms
 * @param {ActionParam.PrimitiveType<"double">} [quotaRemainingTonnes]
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"string">} speciesName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logCatchRecord extends ActionDefinition<logCatchRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logCatchRecord';
    description: 'Create a new catch record entry with species, quantity, and quota-tracking data for administrative purposes.';
    displayName: 'Log Catch Record';
    modifiedEntities: {
      CatchRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logCatchRecord.ParamsDefinition;
    rid: 'ri.action.log-catch-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-catch-record';

    signatures: logCatchRecord.Signatures;
  };
  apiName: 'logCatchRecord';
  type: 'action';
  unsanitizedApiName: 'log-catch-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logCatchRecord: logCatchRecord = {
  apiName: 'logCatchRecord',
  type: 'action',
  unsanitizedApiName: 'log-catch-record',
  osdkMetadata: $osdkMetadata,
};
