document.addEventListener("DOMContentLoaded", function () {
    let dragStartIndex;

    const listedItems = [];
    const draggableList = document.querySelector("ul#draggable-list");
    const checkButton = document.querySelector("button#check-btn");
    const biggestVehicles = [
        "18 Wheels Truck",
        "Regular Truck",
        "Fire Truck",
        "Ambulance",
        "Off Road Pickup",
        "City Pickup",
        "Racing Motor Cycle",
        "Mini Motor",
        "Bicycle",
        "Skate Board"
    ];

    function CreateList() {
        var mainList = [...biggestVehicles];

        mainList
            .map(item => ({ value: item, sort: Math.random() }))
            .sort((a, b) => a.sort - b.sort)
            .map(item => item.value)
            .forEach((vehicle, index) => {

                const listItem = document.createElement("li");

                listItem.setAttribute("data-index", index);
                listItem.innerHTML = `
                <span class="number">${index + 1}</span>
                <div class="draggable" draggable="true">
                    <p class="vehicle-type">${vehicle}</p>
                    <i class="fas fa-grip-lines"></i>
                </div>
            `;

                listedItems.push(listItem);

                draggableList.appendChild(listItem);
            });
    }

    CreateList();
});