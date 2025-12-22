import type { City } from "../interface/City";
import { api } from "./axios";

export async function getCities() {
  const res = await api.get("/cities");
  return res.data;
}

export async function getCityById(id: number) {
  const res = await api.get(`/cities/${id}`);
  return res.data;
}

export const createCity = async (data: City): Promise<City> => {
  const res = await api.post("/cities", data);
  return res.data;
};

export const updateCity = async (id: number,data: City): Promise<City> => {
  const res = await api.put(`/cities/${id}`, data);
  return res.data;
};

export const deleteCity = async (id: number): Promise<void> => {
  await api.delete(`/cities/${id}`)
}
