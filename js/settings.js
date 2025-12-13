// let users = [
//     {
//         name: "Leanne Graham", 
//         username: "Bret",
//         email: "Sincere@april.biz", 
//         phone: "1-770-736-8031 x56442", 
//         website: "hildegard.org",
//         city: "Gwenborough",
//         company: "Romaguera-Crona",
//         quote: "Multi-layered client-server neural-net",
//         posts: "10",
//         albums: "5",
//         tasks: "3"
//     },
//     {
//         name: "Ervin Howell", 
//         username: "Antonette",
//         email: "Shanna@melissa.tv", 
//         phone: "010-692-6593 x09125", 
//         website: "anastasia.net",
//         city: "Wisokyburgh",
//         company: "Deckow-Crist",
//         quote: "Proactive didactic contingency",
//         posts: "8",
//         albums: "7",
//         tasks: "5"
//     },
//     {
//         name: "Clementine Bauch", 
//         username: "Samantha",
//         email: "Nathan@yesenia.net", 
//         phone: "1-463-123-4447", 
//         website: "ramiro.info",
//         city: "McKenziehaven",
//         company: "Romaguera-Jacobson",
//         quote: "Face to face bifurcated interface",
//         posts: "12",
//         albums: "4",
//         tasks: "2"
//     },
//     {
//         name: "Patricia Lebsack", 
//         username: "Karianne",
//         email: "Julianne.OConner@kory.org", 
//         phone: "493-170-9623 x156", 
//         website: "kale.biz",
//         city: "South Elvis",
//         company: "Robel-Corkery",
//         quote: "Multi-tiered zero tolerance productivity",
//         posts: "7",
//         albums: "6",
//         tasks: "4"
//     },
//     {
//         name: "Chelsey Dietrich", 
//         username: "Kamren",
//         email: "Lucio_Hettinger@annie.ca", 
//         phone: "(254)954-1289", 
//         website: "demarco.info",
//         city: "Roscoeview",
//         company: "Keebler LLC",
//         quote: "User-centric fault-tolerant solution",
//         posts: "15",
//         albums: "3",
//         tasks: "8"
//     },
//     {
//         name: "Mrs. Dennis Schulist", 
//         username: "Leopoldo_Corkery",
//         email: "Karley_Dach@jasper.info", 
//         phone: "1-477-935-8478 x6430", 
//         website: "ola.org",
//         city: "South Christy",
//         company: "Considine-Lockman",
//         quote: "Synchronised bottom-line interface",
//         posts: "9",
//         albums: "8",
//         tasks: "6"
//     },
//     {
//         name: "Kurtis Weissnat", 
//         username: "Elwyn.Skiles",
//         email: "Telly.Hoeger@billy.biz", 
//         phone: "210.067.6132", 
//         website: "elvis.io",
//         city: "Howemouth",
//         company: "Johns Group",
//         quote: "Configurable multimedia task-force",
//         posts: "11",
//         albums: "9",
//         tasks: "7"
//     },
//     {
//         name: "Nicholas Runolfsdottir V", 
//         username: "Maxime_Nienow",
//         email: "Sherwood@rosamond.me", 
//         phone: "586.493.6943 x140", 
//         website: "jacynthe.com",
//         city: "Aliyaview",
//         company: "Abernathy Group",
//         quote: "Implemented secondary concept",
//         posts: "6",
//         albums: "2",
//         tasks: "9"
//     },
//     {
//         name: "Glenna Reichert", 
//         username: "Delphine",
//         email: "Chaim_McDermott@dana.io", 
//         phone: "(775)976-6794 x41206", 
//         website: "conrad.com",
//         city: "Bartholomebury",
//         company: "Yost and Sons",
//         quote: "Switchable contextually-based project",
//         posts: "14",
//         albums: "11",
//         tasks: "5"
//     },
//     {
//         name: "Clementina DuBuque", 
//         username: "Moriah.Stanton",
//         email: "Rey.Padberg@karina.biz", 
//         phone: "024-648-3804", 
//         website: "ambrose.net",
//         city: "Lebsackbury",
//         company: "Hoeger LLC",
//         quote: "Centralized empowering task-force",
//         posts: "13",
//         albums: "10",
//         tasks: "4"
//     }
// ];

// function getCards() {
//     let result = "";

//     users.forEach(user => {
//         result += `
//             <div class="card">
//                 <h3>${user.name} <span style="color: #3498db; font-size: 14px;">@${user.username}</span></h3>
                
//                 <div style="display: grid; grid-template-columns: repeat(3, 1fr); text-align: center; margin: 15px 0; padding: 15px; background: #f8f9fa; border-radius: 8px; border: 1px solid #e9ecef;">
//                     <div>
//                         <div style="font-size: 12px; color: #6c757d; text-transform: uppercase;">Posts</div>
//                         <div style="font-size: 18px; font-weight: bold; color: #2c3e50;">${user.posts}</div>
//                     </div>
//                     <div>
//                         <div style="font-size: 12px; color: #6c757d; text-transform: uppercase;">Albums</div>
//                         <div style="font-size: 18px; font-weight: bold; color: #2c3e50;">${user.albums}</div>
//                     </div>
//                     <div>
//                         <div style="font-size: 12px; color: #6c757d; text-transform: uppercase;">Tasks</div>
//                         <div style="font-size: 18px; font-weight: bold; color: #2c3e50;">${user.tasks}</div>
//                     </div>
//                 </div>
                
//                 <p><span class="label">Email:</span> <span class="value">${user.email}</span></p>
//                 <p><span class="label">Phone:</span> <span class="value">${user.phone}</span></p>
//                 <p><span class="label">Website:</span> <span class="value">${user.website}</span></p>
//                 <p><span class="label">City:</span> <span class="value">${user.city}</span></p>
//                 <p><span class="label">Company:</span> <span class="value">${user.company}</span></p>
                
//                 <div style="margin-top: 15px; padding: 12px; background: #f8f9fa; border-radius: 6px; border-left: 4px solid #3498db; font-style: italic; color: #6c757d; font-size: 14px;">
//                     "${user.quote}"
//                 </div>
//             </div>
//         `;
//     });

//     document.getElementById("card").innerHTML = result;
// }

// getCards();










let cars = [
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},
    {img: "../images/download.jpg"},        
];

function getCards() {
    let result = "";

    cars.forEach(car => {
        result += `
            <div class="card">
                <img src="${car.img}" alt="Car">
            </div>
        `;
    });

    document.getElementById("card").innerHTML = result;
}

getCards();


//  <h3>${car.name}</h3>
//                 <p>Yili: ${car.yili}</p>
//                 <p>Narxi: ${car.price}</p>
//                 <p>Familasi: ${car.familyasi}</p>
//                 <p>Xod: ${car.xod}</p>




//  {name: "BYD", yili: "2025", price: "11589$", familyasi: "Seal", xod: "0km", img: "../images/download.jpg"},
//     {name: "BMW", yili: "2022", price: "35000$", familyasi: "M5", xod: "12000km", img: "../images/download.jpg"},
//     {name: "Mercedes", yili: "2023", price: "42000$", familyasi: "E200", xod: "8000km", img: "../images/download.jpg"},
//     {name: "Audi", yili: "2021", price: "28000$", familyasi: "A6", xod: "15000km", img: "../images/download.jpg"},
//     {name: "Kia", yili: "2024", price: "21000$", familyasi: "K5", xod: "0km", img: "../images/download.jpg"},
    
//     {name: "Hyundai", yili: "2023", price: "19500$", familyasi: "Sonata", xod: "5000km", img: "../images/download.jpg"},
//     {name: "Chevrolet", yili: "2020", price: "11000$", familyasi: "Malibu", xod: "30000km", img: "../images/download.jpg"},
//     {name: "Tesla", yili: "2024", price: "50000$", familyasi: "Model 3", xod: "0km", img: "../images/download.jpg"},
//     {name: "Toyota", yili: "2021", price: "25000$", familyasi: "Camry", xod: "20000km", img: "../images/download.jpg"},
//     {name: "Nissan", yili: "2022", price: "23000$", familyasi: "Altima", xod: "18000km", img: "../images/download.jpg"},
    
//     {name: "BYD", yili: "2024", price: "13000$", familyasi: "Han", xod: "0km", img: "../images/download.jpg"},
//     {name: "Honda", yili: "2021", price: "19000$", familyasi: "Accord", xod: "22000km", img: "../images/download.jpg"},
//     {name: "Mazda", yili: "2023", price: "26000$", familyasi: "Mazda 6", xod: "9000km", img: "../images/download.jpg"},
//     {name: "Volkswagen", yili: "2020", price: "17000$", familyasi: "Passat", xod: "31000km", img: "../images/download.jpg"},
//     {name: "Lexus", yili: "2024", price: "33000$", familyasi: "ES350", xod: "0km", img: "../images/download.jpg"},
    
//     {name: "Ford", yili: "2019", price: "15000$", familyasi: "Fusion", xod: "40000km", img: "../images/download.jpg"},
//     {name: "Chevrolet", yili: "2023", price: "21000$", familyasi: "Cruze", xod: "6000km", img: "../images/download.jpg"},
//     {name: "Skoda", yili: "2022", price: "18000$", familyasi: "Octavia", xod: "17000km", img: "../images/download.jpg"},
//     {name: "Renault", yili: "2021", price: "13000$", familyasi: "Talisman", xod: "27000km", img: "../images/download.jpg"},
//     {name: "Peugeot", yili: "2023", price: "22000$", familyasi: "508", xod: "9000km", img: "../images/download.jpg"},