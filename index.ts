// Core data types
export interface User {
  id: string;
  username: string;
  password: string;
  email: string;
  name: string;
  photoURL?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserResponse {
  id: string;
  username: string;
  email: string;
  name: string;
  photoURL?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  authorName: string;
  authorPhotoURL?: string;
  category: string;
  tags: string[];
  coverImage?: string;
  status: "draft" | "published";
  readTime?: number;
  likes: string[];
  bookmarks: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  blogId: string;
  author: string;
  authorName: string;
  authorPhotoURL?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogWithAuthor extends Blog {
  authorName: string;
}

export interface CommentWithAuthor extends Comment {
  authorName: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  blogCount: number;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  subscribedAt: string;
  isActive: boolean;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface BlogsResponse {
  success: boolean;
  blogs: Blog[];
  total: number;
  page: number;
  limit: number;
}

export interface BlogResponse {
  success: boolean;
  blog: Blog;
}

export interface CommentsResponse {
  success: boolean;
  comments: Comment[];
}

export interface CommentResponse {
  success: boolean;
  comment: Comment;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user: UserResponse;
  error?: string;
}

// Form data types
export interface LoginCredentials {
  identifier: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  name: string;
}

export interface BlogFormData {
  title: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImage?: string;
  status: "draft" | "published";
}

export interface CommentFormData {
  content: string;
}

export interface NewsletterFormData {
  email: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Auth context types
export interface AuthState {
  user: UserResponse | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  login: (
    credentials: LoginCredentials
  ) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  register: (
    userData: RegisterData
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  clearError: () => void;
  resetPassword: (
    email: string
  ) => Promise<{ success: boolean; error?: string }>;
}

export type AuthAction =
  | { type: "LOGIN_SUCCESS"; payload: UserResponse }
  | { type: "LOGIN_FAILURE"; payload: string }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "CLEAR_ERROR" };

// Hook return types
export interface UseBlogReturn {
  blogs: Blog[];
  loading: boolean;
  error: string | null;
  createBlog: (
    blogData: BlogFormData
  ) => Promise<{ success: boolean; blog?: Blog; error?: string }>;
  updateBlog: (
    id: string,
    blogData: BlogFormData
  ) => Promise<{ success: boolean; blog?: Blog; error?: string }>;
  deleteBlog: (id: string) => Promise<{ success: boolean; error?: string }>;
  likeBlog: (blogId: string) => Promise<{ success: boolean; error?: string }>;
  bookmarkBlog: (
    blogId: string
  ) => Promise<{ success: boolean; error?: string }>;
  refetch: () => Promise<void>;
}

export interface UseCommentsReturn {
  comments: Comment[];
  loading: boolean;
  error: string | null;
  addComment: (
    content: string
  ) => Promise<{ success: boolean; comment?: Comment; error?: string }>;
  updateComment: (
    id: string,
    content: string
  ) => Promise<{ success: boolean; comment?: Comment; error?: string }>;
  deleteComment: (id: string) => Promise<{ success: boolean; error?: string }>;
  refetch: () => Promise<void>;
}

// Component props types
export interface ProtectedRouteProps {
  children: React.ReactNode;
}

export interface BlogListProps {
  blogs?: Blog[];
  loading?: boolean;
  error?: string | null;
  showPagination?: boolean;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export interface BlogDetailProps {
  blog: Blog;
}

export interface CreateBlogFormProps {
  onSubmit?: (data: BlogFormData) => void;
}

export interface EditBlogFormProps {
  blog: Blog;
}

export interface LoginFormProps {
  onSubmit?: (credentials: LoginCredentials) => void;
}

export interface RegisterFormProps {
  onSubmit?: (data: RegisterData) => void;
}

export interface NewsletterProps {
  onSubmit?: (data: NewsletterFormData) => void;
}

export interface ContactFormProps {
  onSubmit?: (data: ContactFormData) => void;
}

// Utility types
export type Status = "idle" | "loading" | "success" | "error";

export interface ApiError {
  message: string;
  status: number;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface SearchFilters {
  query: string;
  category: string;
  author: string;
  tags: string[];
  dateFrom: string;
  dateTo: string;
  sortBy: "newest" | "oldest" | "popular" | "title";
}
