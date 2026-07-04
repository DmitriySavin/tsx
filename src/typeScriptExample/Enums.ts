// import { log } from "console";

// type statusUnion = "Pending" | "FullFilled" | "Rejected";

// let S1: statusUnion = "FullFilled";

// // : statusUnion = переменная может иметь только что то из перечисленного
// // S1 = "aboba" error
// // S1 = "Rejected" ok

// enum StatusEnum {
//     Pending = "Pending",
//         FullFilled = "FullFilled",
//             Rejected = "Rejected"
// }

// let S2: StatusEnum = StatusEnum.FullFilled;

// enum HttpCode {
//     Succes = 200,
//     Created = 201,
//     BadRequest = 400,
//     ServerError = 500
// }


// const c1: HttpCode = HttpCode.BadRequest;


// enum Role {
//     Admin = "Admin",
//     User = "User",
//     Guest = 'Guest'
// }


// interface User {
//     userName: string,
//     role: Role
// }


// const user: User = {
//     userName: "dima",
//     role: Role.Admin
// }

// // if (user.role !== Role.Admin) {
// //     console.log("user Isnt Admin");
    
// // }