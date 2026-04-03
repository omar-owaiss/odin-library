const container = document.querySelector("#library-container")
const addBtn = document.querySelector(".add-book-btn")
const dialog = document.getElementById("dialog")
const closeBtn = document.getElementById("close")
const submitBtn = document.getElementById("submit")
const nameInput = document.getElementById("name-input")
const authorInput = document.getElementById("author-input")
const pagesInput = document.getElementById("pages-input")
const yearInput = document.getElementById("year-input")
const form = document.getElementById("book-form")

// Constructor for the creation of book objects
function Books(name, year, author, pages, read = false) {
    if (!new.target) {
        throw Error("Please use the new operator to call the constructor")
    }
    
    this.id = crypto.randomUUID()
    this.name = name
    this.year = year
    this.author = author
    this.pages = pages
    this.read = read
}

Books.prototype.toggleRead = function () {
    this.read = !this.read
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
        <p>Year: ${book.year}</p>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.pages} pages</p>`
        container.appendChild(card)
        const rmvBtn = document.createElement("button")
        rmvBtn.textContent = "Remove"
        rmvBtn.classList.add("remove-btn")
        rmvBtn.addEventListener("click", () => {card.remove()})
        const toggleBtn = document.createElement("button")
        toggleBtn.classList.add("toggle-btn")
        toggleBtn.textContent = book.read ? "Read ✅" : "Not Read ❌"
        card.append(toggleBtn, rmvBtn)
        toggleBtn.addEventListener("click", () => {
            book.toggleRead()
            displayBooks()
        })

    })
}

form.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = nameInput.value
    const year = yearInput.value
    const author = authorInput.value
    const pages = pagesInput.value
    addBookToLibrary(name, year, author, pages)
    displayBooks()
    dialog.close()
    form.reset()
})

addBtn.addEventListener("click", () => {
    dialog.showModal()
})

closeBtn.addEventListener("click", () => {
    dialog.close()
})