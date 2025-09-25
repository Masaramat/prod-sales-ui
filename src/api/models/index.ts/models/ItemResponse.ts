/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ItemCategoryResponse } from './ItemCategoryResponse';
import type { UnitOfMeasureResponse } from './UnitOfMeasureResponse';
export type ItemResponse = {
    id?: number;
    name?: string;
    itemCode?: string;
    itemType?: ItemResponse.itemType;
    isExpirable?: boolean;
    isActive?: boolean;
    unitOfMeasure?: UnitOfMeasureResponse;
    itemCategory?: ItemCategoryResponse;
    createdAt?: string;
    updatedAt?: string;
};
export namespace ItemResponse {
    export enum itemType {
        RAW = 'RAW',
        RESALABLE = 'RESALABLE',
        FINISHED = 'FINISHED',
    }
}

