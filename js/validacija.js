import { knjige } from "./podaci.js";
export const form = document.querySelector("#add-form");
export const titleInput = form.elements.title;
export const message = document.querySelector("#message");
export function errorMessage(field) {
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
export function checkField(field) {
    const text = errorMessage(field);
    document.querySelector(`#${field.id}-error`).textContent = text;
    field.setAttribute("aria-invalid", text !== "");
    return text === "";
}
export function checkUniqueTitle() {
    const title = titleInput.value.trim().toLowerCase();
    const exists = knjige.some((k) => k.title.toLowerCase() === title);
    titleInput.setCustomValidity(exists ? "Knjiga s tim nazivom već postoji." : "");
}



