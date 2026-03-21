const container = document.querySelector("#library-container")
const addBtn = document.querySelector(".add-book-btn")
const dialog = document.getElementById("dialog")
const closeBtn = document.getElementById("close")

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
        <p>Pages: ${book.pages} pages</p>
        <button class="remove-btn">Remove book</button>`
        container.appendChild(card)
        const rmvBtn = document.querySelector(".remove-btn")
        card.addEventListener("click", (event) => {card.remove()})

    })
}

addBtn.addEventListener("click", () => {
    dialog.showModal()
    addBookToLibrary()
    displayBooks()
})

closeBtn.addEventListener("click", () => {
    dialog.close()
})