import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateWelfareScore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    animalGroup: {
      displayName: 'AnimalGroup';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    populationCount: {
      displayName: 'PopulationCount';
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
    welfareScore: {
      displayName: 'WelfareScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Update the animal welfare score and compliance status after an inspection.
   */
  export interface Params {
    readonly animalGroup: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspection: ActionParam.PrimitiveType<'timestamp'>;

    readonly populationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly welfareScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the animal welfare score and compliance status after an inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateWelfareScore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateWelfareScore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the animal welfare score and compliance status after an inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} animalGroup
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspection
 * @param {ActionParam.PrimitiveType<"integer">} [populationCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} welfareScore
 */
export interface updateWelfareScore extends ActionDefinition<updateWelfareScore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateWelfareScore';
    description: 'Update the animal welfare score and compliance status after an inspection.';
    displayName: 'Update Welfare Score';
    modifiedEntities: {
      AnimalWelfareRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateWelfareScore.ParamsDefinition;
    rid: 'ri.action.update-welfare-score';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-welfare-score';

    signatures: updateWelfareScore.Signatures;
  };
  apiName: 'updateWelfareScore';
  type: 'action';
  unsanitizedApiName: 'update-welfare-score';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateWelfareScore: updateWelfareScore = {
  apiName: 'updateWelfareScore',
  type: 'action',
  unsanitizedApiName: 'update-welfare-score',
  osdkMetadata: $osdkMetadata,
};
