/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type BatchResponse = {
    id?: number;
    batchNumber?: string;
    expirationDate?: string;
    quantity?: number;
    stockId?: number;
    status?: BatchResponse.status;
    createdAt?: string;
    updatedAt?: string;
};
export namespace BatchResponse {
    export enum status {
        ACTIVE = 'ACTIVE',
        SOLD_OUT = 'SOLD_OUT',
        EXPIRED = 'EXPIRED',
    }
}

