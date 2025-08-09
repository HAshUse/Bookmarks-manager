let add = document.querySelector("#add-bookmark");
let all = document.querySelector("#all");
let work = document.querySelector("#work");
let study = document.querySelector("#study");
let entertainment = document.querySelector("#entertainment");
let div = document.querySelector(".bookmarks-cont");
let container = document.querySelector(".container")

let bookmark = [];
let currentFilter = "All";

// save to local storage
function saveLocal() {
    localStorage.setItem("bookmarksData",JSON.stringify(bookmark));
}
// load from the local storage
function loadBookmarks() {
    const storedBookmarks = localStorage.getItem("bookmarksData");
    bookmark = storedBookmarks ? JSON.parse(storedBookmarks) : [] ;
}


function addBookmark(event) {

    event.preventDefault(); //Stop form from reloading the page

    let bookTitle = document.querySelector("#book-title").value;
    let link = document.querySelector("#link").value;
    let category = document.querySelector("#category").value;

    // optional: prevent adding if fields are empty
    if (bookTitle.trim() === "" || link.trim() === "") {
        alert("Please enter both a title and a link.");
        return;
    }


    const bookmarkObject = {
        id: Date.now(),
        title: bookTitle,
        url: link,
        category
    };

    bookmark.push(bookmarkObject);
    saveLocal();
    renderBookmarks();

        // clear the input fields
    document.querySelector("#book-title").value = "";
    document.querySelector("#link").value = "";
    document.querySelector("#category").value = "Work";
};

// rendering the bookmarks on the page
function renderBookmarks() {
    div.innerHTML = "";
    let filteredBookmarks = filterBookmarks(currentFilter);
    if (filteredBookmarks.length === 0) {
        div.innerHTML = `<p id="empty">No bookmarks found</P>`
        return;
    }
    filteredBookmarks.forEach((element) => {
        const { id, title, url, category } = element;
        let newDiv = document.createElement("div");
        newDiv.setAttribute("class", "book-mark");
        newDiv.innerHTML = `<div><h5>${title}</h5>
    <a href="${url}" class="link">${url}</a>
     <span class="category">${category}</span></div>
     <div><button class="delete-btn" id="${id}">Delete</button></div>`

        const deletebtn = newDiv.querySelector(".delete-btn");
        deletebtn.addEventListener("click", () => deletebookmarks(id));
        div.appendChild(newDiv);
        // div.appendChild(deleteBtn);
    });
}


function filterBookmarks(categoryFilter) {
    if (currentFilter == "All") {
        return bookmark;
    }
    let result = [];
    for(let i=0;i<bookmark.length;i++){
        if(bookmark[i].category === categoryFilter ){
            result.push(bookmark[i]);
        }
    }
    return result;
}

all.addEventListener("click",function(e) {
    e.preventDefault();
    currentFilter = "All";
    renderBookmarks();
});
work.addEventListener("click",function(e) {
    e.preventDefault();
    currentFilter = "Work";
    renderBookmarks();
});
study.addEventListener("click",function(e) {
    e.preventDefault();
    currentFilter = "Study";
    renderBookmarks();
});
entertainment.addEventListener("click",function(e) {
    e.preventDefault();
    currentFilter = "Entertainment";
    renderBookmarks();
});

function deletebookmarks(id) {
    bookmark = bookmark.filter(book => book.id !== id)
    saveLocal();
    renderBookmarks();
}

add.addEventListener("click", addBookmark);

window.addEventListener("DOMContentLoaded", () => {
    loadBookmarks();
    renderBookmarks();
});