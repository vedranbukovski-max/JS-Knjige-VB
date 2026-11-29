import { knjige } from "./podaci.js";
import { form, titleInput, message, errorMessage, checkField, checkUniqueTitle } from "./validacija.js";
console.log(knjige, form, titleInput, message, errorMessage, checkField, checkUniqueTitle);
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
