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

