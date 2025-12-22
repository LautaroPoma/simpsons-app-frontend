import type { CharacterCard } from "./Character";

export interface City{
    id?: number,
    name: string,
    description:string,
    imageUrl: string,
    citizens?: CharacterCard[]
}

export interface CitySmallDTO {
    id: number,
    name: string,
    imageUrl?:string,
}
