console.log("Widget loaded");

function createWidget() {
    const widget = document.createElement("div");
    widget.classList.add("widget");
    widget.textContent = "Soy un widget";
    return widget;
}