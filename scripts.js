const contacts = [
    { name: "Ruan", tel: "123456789" },
    { name: "Murilo", tel: "987654321" },
    { name: "Carlos", tel: "987654321" },
    { name: "João", tel: "987654321" },
    { name: "Mary", tel: "987654321" },
    { name: "Maria", tel: "987654321" },
    { name: "Pedro", tel: "456789123" },
    { name: "Lucas", tel: "789123456" },
    { name: "Ana", tel: "321654987" },
    { name: "John", tel: "987654321" },
    { name: "Jane", tel: "456789123" },
    { name: "Alice", tel: "789123456" },
    { name: "Bob", tel: "321654987" },
];

const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("result");
const searchButton = document.getElementById("search-button");

function search() {

    let i = 0;

    do {

        if (contacts[i].name.toLowerCase() === searchInput.value.toLowerCase()) {

            searchResults.innerHTML = `Name: ${contacts[i].name} <br> Tel: ${contacts[i].tel}`;

            return;
        }

        i++;

    } while (i < contacts.length);

    searchResults.innerHTML = "Contato não encontrado";
}

searchButton.addEventListener("click", search);