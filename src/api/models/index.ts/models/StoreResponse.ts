/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UnitResponse } from './UnitResponse';
export type StoreResponse = {
    id?: number;
    name?: string;
    location?: string;
    storeType?: StoreResponse.storeType;
    unit?: UnitResponse;
    createdAt?: string;
    updatedAt?: string;
};
export namespace StoreResponse {
    export enum storeType {
        PRIMARY = 'PRIMARY',
        SECONDARY = 'SECONDARY',
    }
}

