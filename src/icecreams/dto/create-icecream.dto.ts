import { IsInt, IsNumber, IsOptional, IsString, Min, MinLength } from "class-validator"

export class CreateIcecreamDto {
    @IsString({message: "Fagylalt neve legyen szöveg"})
    @MinLength(3, {message: "Fagylalt neve legyen min. 3 karakter hosszú"})
    name: string
    @IsInt({message: "Fagylalt gombócok száma legyen szám"})
    @Min(1, {message: "Fagylalt gombócok száma legyen min. 1"})
    scoops: number
    @IsNumber({}, {message: "Fagylalt cukormennyisége legyen törtszám"})
    @Min(0, {message: "Fagylalt cukormennyisége legyen min. 0"})
    sugar: number
    @IsString({message: "Fagylalt típusa legyen szöveg"})
    @IsOptional()
    type?: string
}
