import axios from "axios";

export type ContactPayload = {
  fullName: string;
  phoneNumber: string;
  email: string;
  involvedMethod: string;
  volunteerRole: string;
  subject: string;
};

// Types
export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  imageUrl: string;
  status: 'active' | 'completed' | 'paused';
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewsEvent {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  imageUrl: string;
  type: 'news' | 'event';
  eventDate?: string;
  status: 'published' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  altText: string;
  createdAt: string;
}

export interface Donation {
  id: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  currency: string;
  projectId?: string;
  paymentMethod: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId?: string;
  message?: string;
  createdAt: string;
}

export interface Program {
  id: string;
  title: string;
  slug: string;
  description: string;
  fullContent: string;
  imageUrl: string;
  category: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'user' | 'volunteer';
  isActive: boolean;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Contact
export const sendContactMessage = async (payload: ContactPayload) => {
  const response = await api.post("/contact", payload);
  return response.data;
};

// Projects
export const getProjects = async (status?: string): Promise<Project[]> => {
  const params = status ? { status } : {};
  const response = await api.get("/projects", { params });
  return response.data;
};

export const getProjectById = async (id: string): Promise<Project> => {
  const response = await api.get(`/projects/${id}`);
  return response.data;
};

export const getProjectBySlug = async (slug: string): Promise<Project> => {
  const response = await api.get(`/projects/slug/${slug}`);
  return response.data;
};

// News & Events
export const getNewsEvents = async (type?: string, status?: string): Promise<NewsEvent[]> => {
  const params: Record<string, string> = {};
  if (type) params.type = type;
  if (status) params.status = status;
  const response = await api.get("/news-events", { params });
  return response.data;
};

export const getNewsEventById = async (id: string): Promise<NewsEvent> => {
  const response = await api.get(`/news-events/${id}`);
  return response.data;
};

export const getNewsEventBySlug = async (slug: string): Promise<NewsEvent> => {
  const response = await api.get(`/news-events/slug/${slug}`);
  return response.data;
};

// Gallery
export const getGalleryImages = async (category?: string): Promise<GalleryImage[]> => {
  const params = category ? { category } : {};
  const response = await api.get("/gallery", { params });
  return response.data;
};

export const getGalleryImageById = async (id: string): Promise<GalleryImage> => {
  const response = await api.get(`/gallery/${id}`);
  return response.data;
};

// Donations
export const getDonations = async (projectId?: string, status?: string): Promise<Donation[]> => {
  const params: Record<string, string> = {};
  if (projectId) params.projectId = projectId;
  if (status) params.status = status;
  const response = await api.get("/donations", { params });
  return response.data;
};

export const getTotalDonations = async (projectId?: string): Promise<{ total: number }> => {
  const params = projectId ? { projectId } : {};
  const response = await api.get("/donations/total", { params });
  return response.data;
};

export const createDonation = async (donation: {
  donorName: string;
  donorEmail: string;
  amount: number;
  currency?: string;
  projectId?: string;
  paymentMethod: string;
  message?: string;
}): Promise<Donation> => {
  const response = await api.post("/donations", donation);
  return response.data;
};

// Programs
export const getPrograms = async (category?: string, status?: string): Promise<Program[]> => {
  const params: Record<string, string> = {};
  if (category) params.category = category;
  if (status) params.status = status;
  const response = await api.get("/programs", { params });
  return response.data;
};

export const getProgramById = async (id: string): Promise<Program> => {
  const response = await api.get(`/programs/${id}`);
  return response.data;
};

export const getProgramBySlug = async (slug: string): Promise<Program> => {
  const response = await api.get(`/programs/slug/${slug}`);
  return response.data;
};

// Auth
export const register = async (user: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: 'admin' | 'user' | 'volunteer';
}): Promise<AuthResponse> => {
  const response = await api.post("/auth/register", user);
  if (response.data.accessToken) {
    localStorage.setItem('authToken', response.data.accessToken);
    localStorage.setItem('user', JSON.stringify(response.data.user));
  }
  return response.data;
};

export const login = async (credentials: {
  email: string;
  password: string;
}): Promise<AuthResponse> => {
  const response = await api.post("/auth/login", credentials);
  if (response.data.accessToken) {
    localStorage.setItem('authToken', response.data.accessToken);
    localStorage.setItem('user', JSON.stringify(response.data.user));
  }
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const response = await api.get("/auth/me");
    return response.data;
  } catch {
    return null;
  }
};

export default api;
