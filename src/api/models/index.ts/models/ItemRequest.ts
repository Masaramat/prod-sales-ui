/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ItemRequest = {
    name: string;
    itemType: ItemRequest.itemType;
    isExpirable: boolean;
    unitOfMeasureId: number;
    itemCategoryId: number;
};
export namespace ItemRequest {
    export enum itemType {
        RAW = 'RAW',
        RESALABLE = 'RESALABLE',
        FINISHED = 'FINISHED',
    }
}

