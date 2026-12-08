import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Category_Key {
  id: UUIDString;
  __typename?: 'Category_Key';
}

export interface Comment_Key {
  id: UUIDString;
  __typename?: 'Comment_Key';
}

export interface CreateCategoryData {
  category_insert: Category_Key;
}

export interface CreateCommentData {
  comment_insert: Comment_Key;
}

export interface CreateLocationData {
  location_insert: Location_Key;
}

export interface CreateReportData {
  report_insert: Report_Key;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface DeleteCategoryData {
  category_delete?: Category_Key | null;
}

export interface DeleteCommentData {
  comment_delete?: Comment_Key | null;
}

export interface DeleteLocationData {
  location_delete?: Location_Key | null;
}

export interface DeleteReportData {
  report_delete?: Report_Key | null;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface GetCategoryData {
  category?: {
    name: string;
    severityLevel: number;
  };
}

export interface GetCommentData {
  comment?: {
    text: string;
    createdAt: TimestampString;
  };
}

export interface GetLocationData {
  location?: {
    name: string;
    address: string;
  };
}

export interface GetReportData {
  report?: {
    title: string;
    status: string;
    priority: string;
  };
}

export interface GetUserData {
  user?: {
    fullName: string;
    email: string;
    role: string;
  };
}

export interface ListCategoriesData {
  categories: ({
    name: string;
    severityLevel: number;
  })[];
}

export interface ListCommentsData {
  comments: ({
    text: string;
  })[];
}

export interface ListLocationsData {
  locations: ({
    name: string;
    address: string;
  })[];
}

export interface ListReportsData {
  reports: ({
    title: string;
    status: string;
  })[];
}

export interface ListUsersData {
  users: ({
    fullName: string;
    email: string;
  })[];
}

export interface Location_Key {
  id: UUIDString;
  __typename?: 'Location_Key';
}

export interface Report_Key {
  id: UUIDString;
  __typename?: 'Report_Key';
}

export interface UpdateCategoryData {
  category_update?: Category_Key | null;
}

export interface UpdateCommentData {
  comment_update?: Comment_Key | null;
}

export interface UpdateLocationData {
  location_update?: Location_Key | null;
}

export interface UpdateReportData {
  report_update?: Report_Key | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpsertCategoryData {
  category_upsert: Category_Key;
}

export interface UpsertCommentData {
  comment_upsert: Comment_Key;
}

export interface UpsertLocationData {
  location_upsert: Location_Key;
}

export interface UpsertReportData {
  report_upsert: Report_Key;
}

export interface UpsertUserData {
  user_upsert: User_Key;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateCategoryData, undefined>;
  operationName: string;
}
export const createCategoryRef: CreateCategoryRef;

export function createCategory(): MutationPromise<CreateCategoryData, undefined>;
export function createCategory(dc: DataConnect): MutationPromise<CreateCategoryData, undefined>;

interface UpsertCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpsertCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpsertCategoryData, undefined>;
  operationName: string;
}
export const upsertCategoryRef: UpsertCategoryRef;

export function upsertCategory(): MutationPromise<UpsertCategoryData, undefined>;
export function upsertCategory(dc: DataConnect): MutationPromise<UpsertCategoryData, undefined>;

interface UpdateCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateCategoryData, undefined>;
  operationName: string;
}
export const updateCategoryRef: UpdateCategoryRef;

export function updateCategory(): MutationPromise<UpdateCategoryData, undefined>;
export function updateCategory(dc: DataConnect): MutationPromise<UpdateCategoryData, undefined>;

interface DeleteCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteCategoryData, undefined>;
  operationName: string;
}
export const deleteCategoryRef: DeleteCategoryRef;

export function deleteCategory(): MutationPromise<DeleteCategoryData, undefined>;
export function deleteCategory(dc: DataConnect): MutationPromise<DeleteCategoryData, undefined>;

interface GetCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCategoryData, undefined>;
  operationName: string;
}
export const getCategoryRef: GetCategoryRef;

export function getCategory(options?: ExecuteQueryOptions): QueryPromise<GetCategoryData, undefined>;
export function getCategory(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCategoryData, undefined>;

interface ListCategoriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCategoriesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCategoriesData, undefined>;
  operationName: string;
}
export const listCategoriesRef: ListCategoriesRef;

export function listCategories(options?: ExecuteQueryOptions): QueryPromise<ListCategoriesData, undefined>;
export function listCategories(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCategoriesData, undefined>;

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface UpsertUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpsertUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpsertUserData, undefined>;
  operationName: string;
}
export const upsertUserRef: UpsertUserRef;

export function upsertUser(): MutationPromise<UpsertUserData, undefined>;
export function upsertUser(dc: DataConnect): MutationPromise<UpsertUserData, undefined>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateUserData, undefined>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(): MutationPromise<UpdateUserData, undefined>;
export function updateUser(dc: DataConnect): MutationPromise<UpdateUserData, undefined>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface CreateLocationRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateLocationData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateLocationData, undefined>;
  operationName: string;
}
export const createLocationRef: CreateLocationRef;

export function createLocation(): MutationPromise<CreateLocationData, undefined>;
export function createLocation(dc: DataConnect): MutationPromise<CreateLocationData, undefined>;

interface UpsertLocationRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpsertLocationData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpsertLocationData, undefined>;
  operationName: string;
}
export const upsertLocationRef: UpsertLocationRef;

export function upsertLocation(): MutationPromise<UpsertLocationData, undefined>;
export function upsertLocation(dc: DataConnect): MutationPromise<UpsertLocationData, undefined>;

interface UpdateLocationRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateLocationData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateLocationData, undefined>;
  operationName: string;
}
export const updateLocationRef: UpdateLocationRef;

export function updateLocation(): MutationPromise<UpdateLocationData, undefined>;
export function updateLocation(dc: DataConnect): MutationPromise<UpdateLocationData, undefined>;

interface DeleteLocationRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteLocationData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteLocationData, undefined>;
  operationName: string;
}
export const deleteLocationRef: DeleteLocationRef;

export function deleteLocation(): MutationPromise<DeleteLocationData, undefined>;
export function deleteLocation(dc: DataConnect): MutationPromise<DeleteLocationData, undefined>;

interface GetLocationRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetLocationData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetLocationData, undefined>;
  operationName: string;
}
export const getLocationRef: GetLocationRef;

export function getLocation(options?: ExecuteQueryOptions): QueryPromise<GetLocationData, undefined>;
export function getLocation(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetLocationData, undefined>;

interface ListLocationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListLocationsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListLocationsData, undefined>;
  operationName: string;
}
export const listLocationsRef: ListLocationsRef;

export function listLocations(options?: ExecuteQueryOptions): QueryPromise<ListLocationsData, undefined>;
export function listLocations(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListLocationsData, undefined>;

interface CreateReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateReportData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateReportData, undefined>;
  operationName: string;
}
export const createReportRef: CreateReportRef;

export function createReport(): MutationPromise<CreateReportData, undefined>;
export function createReport(dc: DataConnect): MutationPromise<CreateReportData, undefined>;

interface UpsertReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpsertReportData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpsertReportData, undefined>;
  operationName: string;
}
export const upsertReportRef: UpsertReportRef;

export function upsertReport(): MutationPromise<UpsertReportData, undefined>;
export function upsertReport(dc: DataConnect): MutationPromise<UpsertReportData, undefined>;

interface UpdateReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateReportData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateReportData, undefined>;
  operationName: string;
}
export const updateReportRef: UpdateReportRef;

export function updateReport(): MutationPromise<UpdateReportData, undefined>;
export function updateReport(dc: DataConnect): MutationPromise<UpdateReportData, undefined>;

interface DeleteReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteReportData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteReportData, undefined>;
  operationName: string;
}
export const deleteReportRef: DeleteReportRef;

export function deleteReport(): MutationPromise<DeleteReportData, undefined>;
export function deleteReport(dc: DataConnect): MutationPromise<DeleteReportData, undefined>;

interface GetReportRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetReportData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetReportData, undefined>;
  operationName: string;
}
export const getReportRef: GetReportRef;

export function getReport(options?: ExecuteQueryOptions): QueryPromise<GetReportData, undefined>;
export function getReport(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetReportData, undefined>;

interface ListReportsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListReportsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListReportsData, undefined>;
  operationName: string;
}
export const listReportsRef: ListReportsRef;

export function listReports(options?: ExecuteQueryOptions): QueryPromise<ListReportsData, undefined>;
export function listReports(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListReportsData, undefined>;

interface CreateCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateCommentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateCommentData, undefined>;
  operationName: string;
}
export const createCommentRef: CreateCommentRef;

export function createComment(): MutationPromise<CreateCommentData, undefined>;
export function createComment(dc: DataConnect): MutationPromise<CreateCommentData, undefined>;

interface UpsertCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpsertCommentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpsertCommentData, undefined>;
  operationName: string;
}
export const upsertCommentRef: UpsertCommentRef;

export function upsertComment(): MutationPromise<UpsertCommentData, undefined>;
export function upsertComment(dc: DataConnect): MutationPromise<UpsertCommentData, undefined>;

interface UpdateCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateCommentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateCommentData, undefined>;
  operationName: string;
}
export const updateCommentRef: UpdateCommentRef;

export function updateComment(): MutationPromise<UpdateCommentData, undefined>;
export function updateComment(dc: DataConnect): MutationPromise<UpdateCommentData, undefined>;

interface DeleteCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteCommentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteCommentData, undefined>;
  operationName: string;
}
export const deleteCommentRef: DeleteCommentRef;

export function deleteComment(): MutationPromise<DeleteCommentData, undefined>;
export function deleteComment(dc: DataConnect): MutationPromise<DeleteCommentData, undefined>;

interface GetCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCommentData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCommentData, undefined>;
  operationName: string;
}
export const getCommentRef: GetCommentRef;

export function getComment(options?: ExecuteQueryOptions): QueryPromise<GetCommentData, undefined>;
export function getComment(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetCommentData, undefined>;

interface ListCommentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCommentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCommentsData, undefined>;
  operationName: string;
}
export const listCommentsRef: ListCommentsRef;

export function listComments(options?: ExecuteQueryOptions): QueryPromise<ListCommentsData, undefined>;
export function listComments(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCommentsData, undefined>;

