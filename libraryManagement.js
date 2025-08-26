class LibraryItem {
    constructor(title, id, isAvailable) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut() {
        if (this.isAvailable) {
            this.isAvailable = false;        
            console.log(`You have now checked out ${this.title}.`);
        } else {
            console.log(`${this.title} is not available. Please make another selection.`);
        }
    }
    returnItem() {
        this.isAvailable = true;
        console.log(`You have now returned ${this.title}.`);
    }
}

class Book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
}

class DVD extends LibraryItem {
    constructor(title, id, isAvailable, director, duration) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}

class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

const affc = new Book("AFFC", 1, true, "George R.R. Martin", "Fantasy");
const bigLewbowski = new DVD("The Big Lebowski", 2, false, "Ethan Coen, Joel Coen", "1hr 57m");
const weirdTales = new Magazine("Weird Tales", 3, true, "February 1928", "Short Stories Inc.");

affc.checkOut();
affc.checkOut();
affc.returnItem();
affc.checkOut();

console.log(affc.author);
console.log(affc.genre);

console.log(bigLewbowski.director);
console.log(bigLewbowski.duration);

console.log(weirdTales.issueNumber);