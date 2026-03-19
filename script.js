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
let library = []
function addBookToLibrary(theName, theYear, theAuthor, thePages) {
    const book = new Books(theName, theYear, theAuthor, thePages)
    library.push(book)
}
// const book1 = new Books("book1", 1972, "omar", 352)
// const book2 = new Books("book2", 1958, "sara", 432)
// const book3 = new Books("book3", 1996, "Nada", 267)
// const book4 = new Books("book4", 1981, "Safwat", 573)