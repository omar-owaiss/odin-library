const container = document.querySelector("#library-container")
const addBtn = document.querySelector(".add-book-btn")

// Constructor for the creation of book objects
function Books(name, year, author, pages) {
    if (!new.target) {
        throw Error("Please use the new operator to call the constructor")
    }
    
    this.id = crypto.randomUUID()
    this.name = name
    this.year = year
    this.author = author
    this.pages = pages
}

// The array is the main storage of our created books
let library = []

// Create the books and add them to the library array
function addBookToLibrary(theName, theYear, theAuthor, thePages) {
    const book = new Books(theName, theYear, theAuthor, thePages)
    library.push(book)
}

// Display the created books to the webpage
function displayBooks() {
    container.innerHTML = ""
    library.forEach(book => {
        const card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML = `
        <p>Title: ${book.name}</p>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.pages} pages</p>`
        card.style.cssText = "background: white; border-left: 3px solid brown; border-radius: 5px; padding: 10px; box-shadow: 1px 2px 2px rgb(158, 158, 158)"
        container.appendChild(card)
    })
}

addBtn.addEventListener("click", () => {
    addBookToLibrary()
    displayBooks()
})