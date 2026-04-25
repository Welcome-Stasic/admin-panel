import type { EventItem, FormValues } from "../../types/events";
import apiClient from "../axios";
import {
  ADD_EVENT_IMAGE,
  CREATE_EVENT,
  DELETE_EVENT,
  DELETE_EVENT_IMAGE,
  GET_EVENT,
  GET_EVENT_IMAGE,
  GET_EVENTS,
  UPDATE_EVENT,
} from "../endpoints";

export const getEvents = async (): Promise<EventItem[]> => {
  const response = await apiClient.get(GET_EVENTS);
  return response.data;
};
export const getEventsById = async (id: string): Promise<EventItem> => {
  const response = await apiClient.get(`${GET_EVENT}/${id}`);
  return response.data;
};
export const changeEventById = async (
  id: string,
  data: EventItem,
): Promise<EventItem> => {
  await apiClient.put(`${UPDATE_EVENT}/${id}`, data);
  return data;
};
export const createEvent = async (data: FormValues): Promise<EventItem> => {
  const response = await apiClient.post(CREATE_EVENT, data);
  return response.data;
};
export const deleteEventById = async (id: string): Promise<void> => {
  await apiClient.delete(`${DELETE_EVENT}/${id}`);
};
export const addEventImage = async (
  eventId: string,
  index: number,
  file: File,
): Promise<void> => {
  const formData = new FormData();
  formData.append("file", file);
  await apiClient.post(`${ADD_EVENT_IMAGE}/${eventId}/${index}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const getEventImage = async (
  eventId: string,
  index: number,
): Promise<Blob | null> => {
  try {
    const response = await apiClient.get(
      `${GET_EVENT_IMAGE}/${eventId}/${index}`,
      {
        responseType: "blob",
      },
    );
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) return null;
    throw error;
  }
};

export const deleteEventImage = async (
  eventId: string,
  index: number,
): Promise<void> => {
  await apiClient.delete(`${DELETE_EVENT_IMAGE}/${eventId}/${index}`);
};
