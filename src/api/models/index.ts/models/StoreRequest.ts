/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type StoreRequest = {
    name: string;
    location: string;
    storeType: StoreRequest.storeType;
    unitId: number;
};
export namespace StoreRequest {
    export enum storeType {
        PRIMARY = 'PRIMARY',
        SECONDARY = 'SECONDARY',
    }
}

