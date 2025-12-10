const  sections = document.querySelectorAll("section");
for(const section of sections){
    // console.log(section);
    section.style.border = "2px solid steelblue";
    section.style.marginBottom = "5px";
    section.style.borderRadius = "15px";
    section.style.paddingLeft = "7px";
    section.style.backgroundColor = " lightblue";
}

// const placesContainer = document.getElementById("places-container");

// placesContainer.style.backgroundColor = "lightgreen"

const placesContainer = document.getElementById("places-container");

placesContainer.classList.add("text-center")

placesContainer.classList.remove("large-text")

