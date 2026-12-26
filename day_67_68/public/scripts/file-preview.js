const filePickerElement = document.querySelector("#image");
const imagePreview = document.querySelector("#image-preview");


filePickerElement.addEventListener("change", function () {
    const files = filePickerElement.files;

    if (!files || files.length === 0) {
        imagePreview.computedStyleMap.display = "none";
        return;
    }

    const pickedFile = files[0];
    imagePreview.src = URL.createObjectURL(pickedFile);
    imagePreview.style.display = "block";
})