// type HeroId = `${string}-${string}-${string}-${string}-${string}`;
// type HeroPowerScale = 'local' | 'national' | 'global' | 'universal';

// const enableanimationduration: boolean | number = 200;

// type HeroBasicInfoInputs = {
//     name: string;
//     age: number;
// }

// type HeroProperties = {
//     readonly id?: HeroId;
//     isActive?: boolean;
//     powerScale?: HeroPowerScale;
// }

// type Hero = HeroBasicInfoInputs & HeroProperties;

// let hero: Hero = {
//     name: "Superman",
//     age: 30
// }

// function createHero(inputs: HeroBasicInfoInputs): Hero{
//     const { name, age } = inputs;
//     return { id: '123e4567-e89b-12d3-a456-426614174000',
//         name, age, isActive: true }
// }

// const thor = createHero({ name: "Thor", age: 1500 });
// thor.powerScale = 'global';

//Type Indexing
// type HeroProperties = {
//     isActive: boolean,
//     address: {
//         planet: string,
//         city: string
//     }
// }

// const addressHero: HeroProperties['address'] = {
//     planet: 'Earth',
//     city: 'Metropolis'
// }


// const address = {
//     planet: 'Earth',
//     city: 'Metropolis'
// }

// type Address = typeof address;

// const addressHero: Address = {
//     planet: 'Mars',
//     city: 'YT'
// }

// function createAddress() {
//     return {
//         planet: 'Earth',
//         city: 'Metropolis'
//     }
// }

// type Address = ReturnType<typeof createAddress>;

// const languages: (string | number)[] = [];
// languages.push('TypeScript');
// languages.push(2);

// const languagesA: Array<string> = [];
// languagesA.push('TypeScript');

//Array de tipos de datos

//Matices y tuplas
// type CellValue = 'X' | 'O' | '';


// type GameBoard = [
//     //tuplas
//     [CellValue, CellValue, CellValue],
//     [CellValue, CellValue, CellValue],
//     [CellValue, CellValue, CellValue]
// ]

// const gameboard: GameBoard = [
//     ['X', 'O', 'X'],
//     ['O', 'X', 'O'],
//     ['X', 'O', 'X']
// ]

// type RGB = readonly [number, number, number];

// const red: RGB = [255, 0, 0];
// const green: RGB = [0, 255, 0];
// const blue: RGB = [0, 0, 255];

// red.push(4);

// enum ERROR_TYPES {
//     NOT_FOUND,
//     UNAUTHORIZED,
//     FORBIDDEN,
//     INTERNAL_SERVER_ERROR
// }

// function mostrarMensaje(tipoError: ERROR_TYPES) {    
//     if(tipoError === ERROR_TYPES.NOT_FOUND) {
//         console.log("Error: Not Found");
//     } else if (tipoError === ERROR_TYPES.UNAUTHORIZED) {
//         console.log("Error: Unauthorized");
//     } else if (tipoError === ERROR_TYPES.FORBIDDEN) {
//         console.log("Error: Forbidden");
//     } else if (tipoError === ERROR_TYPES.INTERNAL_SERVER_ERROR) {
//         console.log("Error: Internal Server Error");
//     }
// } 

const canvas = document.getElementById('myCanvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

const canvas1 = document.getElementById('myCanvas') as HTMLCanvasElement;
if (canvas1 instanceof HTMLCanvasElement){
    const ctx1 = canvas1.getContext('2d');
}