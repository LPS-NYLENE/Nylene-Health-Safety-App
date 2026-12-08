import { CreateCategoryData, UpsertCategoryData, UpdateCategoryData, DeleteCategoryData, GetCategoryData, ListCategoriesData, CreateUserData, UpsertUserData, UpdateUserData, DeleteUserData, GetUserData, ListUsersData, CreateLocationData, UpsertLocationData, UpdateLocationData, DeleteLocationData, GetLocationData, ListLocationsData, CreateReportData, UpsertReportData, UpdateReportData, DeleteReportData, GetReportData, ListReportsData, CreateCommentData, UpsertCommentData, UpdateCommentData, DeleteCommentData, GetCommentData, ListCommentsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateCategory(options?: useDataConnectMutationOptions<CreateCategoryData, FirebaseError, void>): UseDataConnectMutationResult<CreateCategoryData, undefined>;
export function useCreateCategory(dc: DataConnect, options?: useDataConnectMutationOptions<CreateCategoryData, FirebaseError, void>): UseDataConnectMutationResult<CreateCategoryData, undefined>;

export function useUpsertCategory(options?: useDataConnectMutationOptions<UpsertCategoryData, FirebaseError, void>): UseDataConnectMutationResult<UpsertCategoryData, undefined>;
export function useUpsertCategory(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertCategoryData, FirebaseError, void>): UseDataConnectMutationResult<UpsertCategoryData, undefined>;

export function useUpdateCategory(options?: useDataConnectMutationOptions<UpdateCategoryData, FirebaseError, void>): UseDataConnectMutationResult<UpdateCategoryData, undefined>;
export function useUpdateCategory(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateCategoryData, FirebaseError, void>): UseDataConnectMutationResult<UpdateCategoryData, undefined>;

export function useDeleteCategory(options?: useDataConnectMutationOptions<DeleteCategoryData, FirebaseError, void>): UseDataConnectMutationResult<DeleteCategoryData, undefined>;
export function useDeleteCategory(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteCategoryData, FirebaseError, void>): UseDataConnectMutationResult<DeleteCategoryData, undefined>;

export function useGetCategory(options?: useDataConnectQueryOptions<GetCategoryData>): UseDataConnectQueryResult<GetCategoryData, undefined>;
export function useGetCategory(dc: DataConnect, options?: useDataConnectQueryOptions<GetCategoryData>): UseDataConnectQueryResult<GetCategoryData, undefined>;

export function useListCategories(options?: useDataConnectQueryOptions<ListCategoriesData>): UseDataConnectQueryResult<ListCategoriesData, undefined>;
export function useListCategories(dc: DataConnect, options?: useDataConnectQueryOptions<ListCategoriesData>): UseDataConnectQueryResult<ListCategoriesData, undefined>;

export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;

export function useUpsertUser(options?: useDataConnectMutationOptions<UpsertUserData, FirebaseError, void>): UseDataConnectMutationResult<UpsertUserData, undefined>;
export function useUpsertUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertUserData, FirebaseError, void>): UseDataConnectMutationResult<UpsertUserData, undefined>;

export function useUpdateUser(options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, void>): UseDataConnectMutationResult<UpdateUserData, undefined>;
export function useUpdateUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, void>): UseDataConnectMutationResult<UpdateUserData, undefined>;

export function useDeleteUser(options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;
export function useDeleteUser(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;

export function useGetUser(options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;
export function useGetUser(dc: DataConnect, options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;

export function useListUsers(options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;
export function useListUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;

export function useCreateLocation(options?: useDataConnectMutationOptions<CreateLocationData, FirebaseError, void>): UseDataConnectMutationResult<CreateLocationData, undefined>;
export function useCreateLocation(dc: DataConnect, options?: useDataConnectMutationOptions<CreateLocationData, FirebaseError, void>): UseDataConnectMutationResult<CreateLocationData, undefined>;

export function useUpsertLocation(options?: useDataConnectMutationOptions<UpsertLocationData, FirebaseError, void>): UseDataConnectMutationResult<UpsertLocationData, undefined>;
export function useUpsertLocation(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertLocationData, FirebaseError, void>): UseDataConnectMutationResult<UpsertLocationData, undefined>;

export function useUpdateLocation(options?: useDataConnectMutationOptions<UpdateLocationData, FirebaseError, void>): UseDataConnectMutationResult<UpdateLocationData, undefined>;
export function useUpdateLocation(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateLocationData, FirebaseError, void>): UseDataConnectMutationResult<UpdateLocationData, undefined>;

export function useDeleteLocation(options?: useDataConnectMutationOptions<DeleteLocationData, FirebaseError, void>): UseDataConnectMutationResult<DeleteLocationData, undefined>;
export function useDeleteLocation(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteLocationData, FirebaseError, void>): UseDataConnectMutationResult<DeleteLocationData, undefined>;

export function useGetLocation(options?: useDataConnectQueryOptions<GetLocationData>): UseDataConnectQueryResult<GetLocationData, undefined>;
export function useGetLocation(dc: DataConnect, options?: useDataConnectQueryOptions<GetLocationData>): UseDataConnectQueryResult<GetLocationData, undefined>;

export function useListLocations(options?: useDataConnectQueryOptions<ListLocationsData>): UseDataConnectQueryResult<ListLocationsData, undefined>;
export function useListLocations(dc: DataConnect, options?: useDataConnectQueryOptions<ListLocationsData>): UseDataConnectQueryResult<ListLocationsData, undefined>;

export function useCreateReport(options?: useDataConnectMutationOptions<CreateReportData, FirebaseError, void>): UseDataConnectMutationResult<CreateReportData, undefined>;
export function useCreateReport(dc: DataConnect, options?: useDataConnectMutationOptions<CreateReportData, FirebaseError, void>): UseDataConnectMutationResult<CreateReportData, undefined>;

export function useUpsertReport(options?: useDataConnectMutationOptions<UpsertReportData, FirebaseError, void>): UseDataConnectMutationResult<UpsertReportData, undefined>;
export function useUpsertReport(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertReportData, FirebaseError, void>): UseDataConnectMutationResult<UpsertReportData, undefined>;

export function useUpdateReport(options?: useDataConnectMutationOptions<UpdateReportData, FirebaseError, void>): UseDataConnectMutationResult<UpdateReportData, undefined>;
export function useUpdateReport(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateReportData, FirebaseError, void>): UseDataConnectMutationResult<UpdateReportData, undefined>;

export function useDeleteReport(options?: useDataConnectMutationOptions<DeleteReportData, FirebaseError, void>): UseDataConnectMutationResult<DeleteReportData, undefined>;
export function useDeleteReport(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteReportData, FirebaseError, void>): UseDataConnectMutationResult<DeleteReportData, undefined>;

export function useGetReport(options?: useDataConnectQueryOptions<GetReportData>): UseDataConnectQueryResult<GetReportData, undefined>;
export function useGetReport(dc: DataConnect, options?: useDataConnectQueryOptions<GetReportData>): UseDataConnectQueryResult<GetReportData, undefined>;

export function useListReports(options?: useDataConnectQueryOptions<ListReportsData>): UseDataConnectQueryResult<ListReportsData, undefined>;
export function useListReports(dc: DataConnect, options?: useDataConnectQueryOptions<ListReportsData>): UseDataConnectQueryResult<ListReportsData, undefined>;

export function useCreateComment(options?: useDataConnectMutationOptions<CreateCommentData, FirebaseError, void>): UseDataConnectMutationResult<CreateCommentData, undefined>;
export function useCreateComment(dc: DataConnect, options?: useDataConnectMutationOptions<CreateCommentData, FirebaseError, void>): UseDataConnectMutationResult<CreateCommentData, undefined>;

export function useUpsertComment(options?: useDataConnectMutationOptions<UpsertCommentData, FirebaseError, void>): UseDataConnectMutationResult<UpsertCommentData, undefined>;
export function useUpsertComment(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertCommentData, FirebaseError, void>): UseDataConnectMutationResult<UpsertCommentData, undefined>;

export function useUpdateComment(options?: useDataConnectMutationOptions<UpdateCommentData, FirebaseError, void>): UseDataConnectMutationResult<UpdateCommentData, undefined>;
export function useUpdateComment(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateCommentData, FirebaseError, void>): UseDataConnectMutationResult<UpdateCommentData, undefined>;

export function useDeleteComment(options?: useDataConnectMutationOptions<DeleteCommentData, FirebaseError, void>): UseDataConnectMutationResult<DeleteCommentData, undefined>;
export function useDeleteComment(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteCommentData, FirebaseError, void>): UseDataConnectMutationResult<DeleteCommentData, undefined>;

export function useGetComment(options?: useDataConnectQueryOptions<GetCommentData>): UseDataConnectQueryResult<GetCommentData, undefined>;
export function useGetComment(dc: DataConnect, options?: useDataConnectQueryOptions<GetCommentData>): UseDataConnectQueryResult<GetCommentData, undefined>;

export function useListComments(options?: useDataConnectQueryOptions<ListCommentsData>): UseDataConnectQueryResult<ListCommentsData, undefined>;
export function useListComments(dc: DataConnect, options?: useDataConnectQueryOptions<ListCommentsData>): UseDataConnectQueryResult<ListCommentsData, undefined>;
