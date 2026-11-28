const knjige = [
    { id: crypto.randomUUID(), title: "Čudnovate zgode šegrta Hlapića", author: "Ivana Brlić Mažuranić", year: 1913, genre: "dječji", read: true },
    { id: crypto.randomUUID(), title: "Gregov Dnevnik", author: "Jeff Kinney", year: 2007, genre: "dječji", read: true },
    { id: crypto.randomUUID(), title: "Izbor iz poezije", author: "Antun Gustav Matoš", year: 1914, genre: "poezija", read: true },
    { id: crypto.randomUUID(), title: "Stranac", author: "Albert Camus", year: 1942, genre: "filozofski", read: false },
    { id: crypto.randomUUID(), title: "Tisuću devetsto osamdeset četvrta", author: "George Orwell", year: 1949, genre: "znanstvena-fantastika", read: false },
    { id: crypto.randomUUID(), title: "Sramota je nemati", author: "Radovan Šešelj", year: 2023, genre: "poezija", read: false }
];
const list = document.querySelector("#list");
const empty = document.querySelector("#empty");
const counter = document.querySelector("#counter");
const state = {
    query: "",
    genre: "all",
    sort: "title-asc",
};
function createItem(knjiga) {
    const li = document.createElement("li");
    li.dataset.id = knjiga.id;
    li.className = "flex items-center gap-2 rounded bg-white p-4 shadow";
    li.classList.toggle("opacity-60", knjiga.read);
    const text = document.createElement("span");
    text.className = "flex-1";
    text.classList.toggle("line-through", knjiga.read);
    text.textContent = `${knjiga.title} - ${knjiga.author} (${knjiga.year}) [${knjiga.genre}]`;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.dataset.action = "toggle";
    toggle.className = "rounded bg-blue-600 px-2 py-1 text-sm hover:bg-blue-800";
    toggle.textContent = knjiga.read ? "Vrati" : "Pročitano";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.dataset.action = "remove";
    remove.className = "rounded bg-red-600 px-2 py-1 text-sm hover:bg-red-800";
    remove.textContent = "Ukloni";
    li.append(text, toggle, remove);
    return li;
}
function visibleBooks() {
    const query = state.query.trim().toLowerCase();
    const filtered = knjige.filter((k) => {
        const matchesQuery = k.title.toLowerCase().includes(query) || k.author.toLowerCase().includes(query);
        const matchesGenre = state.genre === "all" || k.genre === state.genre;
        return matchesQuery && matchesGenre;
    });
    const comparisons = {
        "title-asc": (a, b) => a.title.localeCompare(b.title, "hr"),
        "title-desc": (a, b) => b.title.localeCompare(a.title, "hr"),
        "author-asc": (a, b) => a.author.localeCompare(b.author, "hr"),
        "author-desc": (a, b) => b.author.localeCompare(a.author, "hr"),
        "year-asc": (a, b) => a.year - b.year,
        "year-desc": (a, b) => b.year - a.year
    };
    return filtered.toSorted(comparisons[state.sort]);
}
function render() {
    const visible = visibleBooks();
    list.replaceChildren(...visible.map(createItem));
    counter.textContent = `Prikazano ${visible.length} knjiga od ukupno ${knjige.length}`;
    empty.hidden = visible.length > 0;
}
list.addEventListener("click", (e) => {
    console.log("target", e.target);
    console.log("currentTarget", e.currentTarget);
    const button = e.target.closest("[data-action]");
    if (!button) return;
    const id = button.closest("li").dataset.id;
    if (button.dataset.action === "toggle") {
        const knjiga = knjige.find((k) => k.id === id);
        knjiga.read = !knjiga.read;
    } else if (button.dataset.action === "remove") {
        knjige.splice(knjige.findIndex((k) => k.id === id), 1);
    }
    render();
});
document.querySelector("#hint-close").addEventListener("click", () => {
    document.querySelector("#hint").remove();
}, { once: true });
const form = document.querySelector("#add-form");
const titleInput = form.elements.title;
const message = document.querySelector("#message");
function errorMessage(field) {
    const v = field.validity;
    if (v.valueMissing) return "Ovo polje je obavezno";
    if (field.value.trim().length < field.minLength) return `Upišite barem ${field.minLength} znaka`;
    if (v.badInput) return "Upišite broj";
    if (v.rangeUnderflow) return `Najniža upisiva godina za djelo je ${field.min}`;
    if (v.rangeOverflow) return `Najviša upisiva godina za djelo je ${field.max}`;
    if (v.stepMismatch) return "Upiši cijeli broj godine.";
    if (v.customError) return field.validationMessage;
    return "";
}
function checkField(field) {
    const text = errorMessage(field);
    document.querySelector(`#${field.id}-error`).textContent = text;
    field.setAttribute("aria-invalid", text !== "");
    return text === "";
}
function checkUniqueTitle() {
    const title = titleInput.value.trim().toLowerCase();
    const exists = knjige.some((k) => k.title.toLowerCase() === title);
    titleInput.setCustomValidity(exists ? "Knjiga s tim nazivom već postoji." : "");
}
let submitAttempted = false;
form.addEventListener("submit", (e) => {
    e.preventDefault();
    submitAttempted = true;
    titleInput.value = titleInput.value.trim();
    checkUniqueTitle();
    const fields = [...form.elements].filter((el) => el.willValidate && el.required);
    const results = fields.map(checkField);
    const firstInvalid = fields[results.indexOf(false)];
    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    knjige.push({
        id: crypto.randomUUID(),
        title: data.title,
        author: data.author,
        year: Number(data.year),
        genre: data.genre,
        read: form.elements.read.checked
    });
    render();
    message.textContent = `Dodano: ${data.title}`;
    form.reset();
    submitAttempted = false;
    titleInput.focus();
});
form.addEventListener("input", (e) => {
    if (e.target === titleInput) checkUniqueTitle();
    if (submitAttempted && e.target.required) checkField(e.target);
});
const search = document.querySelector("#search");
search.addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
});
search.addEventListener("keyword", (e) => {
    if (e.key === "Escape") {
        search.value = "";
        state.query = "";
        render();
    }
});
const genreFilter = document.querySelector("#genre-filter");
const genres = [...new Set(knjige.map((k) => k.genre))].sort((a, b) => a.localeCompare(b, "hr"));
for (const genre of genres) {
    genreFilter.append(new Option(genre, genre));
}
genreFilter.addEventListener("change", (e) => {
    state.genre = e.target.value;
    render();
})
document.querySelector("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
});
render();
