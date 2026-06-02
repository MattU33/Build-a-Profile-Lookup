console.log('=== 3. objects and arrays as data modelling===');

const book1 = {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    pages: 464,
    available: true,
}
console.log('1) one book object');
console.log('  $(book.title) by $(book.author) has $(book.pages) pages')

const library = [
    { title: 'Clean Code', author: 'Robert C. Martin', pages: 464, available: true },
    { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', pages: 176, available: false },
    { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', pages: 472, available: true },
    { title: 'You Dont Know JS', author: 'Kyle Simpson', pages: 278, available: true}
];

console.log('\n2) the library has $(library.length) books');

// ------ 3) looping with forEach() method ---------------
console.log('\n3) all titles:');
library.forEach(book => {
    console.log('  - ' + book.title);
});

// -------4) filter: creates a NEW array with only the items that return 'true' ---------
const available = library.filter(book => book.available);
console.log('\n4) books currently available:');
available.forEach(book => {
    console.log('  - ' + book.title);
});

// -------5) map: creates a NEW array by transforming every single item --------------
const titles = library.map(book => book.title);
console.log('\n5) all book titles:');
console.log(`  - ${titles.join(', ')}`);

// ---------6) find: get the FIRST item that matches --------------
const longBook = library.find(book => book.pages > 400);
console.log('\n6) first book with more than 400 pages:');
console.log(`  - ${longBook.title}`);

// ----------7) reduce: combine all items into one value ---------------
const totalPages = library.reduce((sum, book) => sum + book.pages, 0);
console.log(`\n7) total pages across all books: ${totalPages}`);

// ---------8) nested data: object inside object, array inside object -------------
const studentRecord = {
    id: '5-101',
    name: 'layla',
    adress: {
        street: '12 university Rd',
        city: 'beirut',
        country: 'lebanon'
    },
    grades: [85, 92, 78, 88],
};

console.log('\n8) nested data:')    
console.log(`    name: ${studentRecord.name}`);
console.log(`    city: ${studentRecord.adress.city}`);
console.log(`    country: ${studentRecord.adress.country}`);
console.log(`    grades: ${studentRecord.grades.join(', ')}`);

const sume = studentRecord.grades.reduce((a, b) => a + b, 0);
const average = sume / studentRecord.grades.length;
console.log(`    average: ${average}`);

console.log('\nDone.\n');


//04 trust boundary
// - your program (which you control completely), and
// - the outside world (which you have no control completely and cannot trust)
//
// outside this boundary is anything that comes from a user submtting a form,
// a request over the internet, r a file you didnt write yourself
//
// that incoming data could be:
// - missing entirly (null or undefined)
// - the wrong type (a string instead of a number)
// - malicious (a hacker trging to send code to break your database)
//
// the golden rule of software engineering:
// never, ever trust the user input. always validate and sanitise data
// the moment it corrses into your program

// in real apps the boundary is usally
// - a form on a webpage 
// - a request from another server
// - a file uploaded by a user

// below we simulate a signup form. we expect
// { username: string, age: number, email: string with "@" }

console.log('=== 4. the trust boundary ===\n');

function validateSignup(data) {
    if (data === null || typeof data !== 'object') {
        return { ok: false, error: 'Input must be an object' };
    }}

    // 2) username: must be a styting of 3 to 20 characters.
    if (typeof input.username !== 'string') {
        erros.push('Username must be a string');
    } else if (input.username.length < 3 || input.username.length > 20) {
        errors.push('Username must be between 3 and 20 characters');
    }

    if (errors.length > 0) {
        return { ok: false, error: errors};
    }

    return { ok: true, data: input };


    const inpujts = [
        { username: 'alice', age: 30, email: 'alice@example.com' },
        { username: 'bob', age: 25, email: 'bob@example.com' },
        { username: 'charlie', age: 35, email: 'not-an-email' }
    ];

    //--------------------------------------------------------------------


    // - arrays as stacks and queues
    // - objects as hash maps and (dictionaries) for fast looups)
    // - basic algorithms: finding the maximum and counting frequencies

    //using notbook.lm to generate a infogrpahic on the topic of the 3 above

    //----------------------------------------------------0-0-0-0-0-0-0-0-0

  