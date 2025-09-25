/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RoleResponse } from './RoleResponse';
import type { UnitResponse } from './UnitResponse';
export type UserResponse = {
    id?: number;
    firstName?: string;
    lastName?: string;
    middleName?: string;
    username?: string;
    address?: string;
    phone?: string;
    email?: string;
    enabled?: boolean;
    accountExpired?: boolean;
    credentialsExpired?: boolean;
    accountLocked?: boolean;
    roles?: Array<RoleResponse>;
    unit?: UnitResponse;
};

