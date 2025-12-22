import type { CharacterCard, Character } from "../interface/Character";
import { api } from "./axios";

export const getCharacters = async (): Promise<CharacterCard[]> => {
  const res = await api.get("/characters");
  return res.data;
};

export const getCharacterById = async (id: number): Promise<Character> => {
  const res = await api.get(`/characters/${id}`);
  return res.data;
};

export const getCharactersByCity = async (cityId: number): Promise<CharacterCard[]> => {
  const res = await api.get(`/characters/city/${cityId}`);
  return res.data;
};

export const createCharacter = async (data: Character): Promise<Character> => {
  const res = await api.post("/characters", data);
  return res.data;
};

export const updateCharacter = async (id: number,data: Character): Promise<Character> => {
  const res = await api.put(`/characters/${id}`, data);
  return res.data;
};

export const deleteCharacter = async (id: number): Promise<void> => {
  await api.delete(`/characters/${id}`)
}
