export interface CharacterCard{
    id: number,
    name: string,
    occupation: string,
    imgUrl:string,
}

export interface Character{
    id?: number,
    name: string,
    occupation: string,
    gender: CharacterGender,
    age: number,
    imgUrl: string,
    status: CharacterStatus,
    phrase: string,
    cityId: number | null,
    cityName?: string;
}

export type CharacterGender = "MALE" | "FEMALE";
export type CharacterStatus = "ALIVE" | "DEAD" | "UNKNOWN";

