function upDate(previewPic) {
    console.log("Event triggered: upDate()");
    console.log("Image ALT:", previewPic.alt);
    console.log("Image SRC:", previewPic.src);

    let imageDiv = document.getElementById("image");

    // Cập nhật nền
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    // Cập nhật chữ
    imageDiv.textContent = previewPic.alt;
    imageDiv.style.color = "#fff";
}

function undo() {
    console.log("Event triggered: undo()");

    let imageDiv = document.getElementById("image");

    // Trả lại nền trống
    imageDiv.style.backgroundImage = "url('')";
    // Trả lại chữ gốc
    imageDiv.textContent = "Hover over an image below to display here.";
    imageDiv.style.color = "#555";
}
