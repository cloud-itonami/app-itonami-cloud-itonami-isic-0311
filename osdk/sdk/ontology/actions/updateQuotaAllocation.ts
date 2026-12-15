import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateQuotaAllocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedTonnes: {
      displayName: 'AllocatedTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    consumedTonnes: {
      displayName: 'ConsumedTonnes';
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
    seasonEnd: {
      displayName: 'SeasonEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    seasonStart: {
      displayName: 'SeasonStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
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
   * Adjust the consumed tonnes or season dates on a fleet quota allocation record.
   */
  export interface Params {
    readonly allocatedTonnes: ActionParam.PrimitiveType<'double'>;

    readonly consumedTonnes: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly seasonEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly seasonStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adjust the consumed tonnes or season dates on a fleet quota allocation record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateQuotaAllocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateQuotaAllocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adjust the consumed tonnes or season dates on a fleet quota allocation record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allocatedTonnes
 * @param {ActionParam.PrimitiveType<"double">} consumedTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [seasonEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [seasonStart]
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateQuotaAllocation extends ActionDefinition<updateQuotaAllocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateQuotaAllocation';
    description: 'Adjust the consumed tonnes or season dates on a fleet quota allocation record.';
    displayName: 'Update Quota Allocation';
    modifiedEntities: {
      FleetQuotaAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: updateQuotaAllocation.ParamsDefinition;
    rid: 'ri.action.update-quota-allocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-quota-allocation';

    signatures: updateQuotaAllocation.Signatures;
  };
  apiName: 'updateQuotaAllocation';
  type: 'action';
  unsanitizedApiName: 'update-quota-allocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateQuotaAllocation: updateQuotaAllocation = {
  apiName: 'updateQuotaAllocation',
  type: 'action',
  unsanitizedApiName: 'update-quota-allocation',
  osdkMetadata: $osdkMetadata,
};
