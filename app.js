


let search_box = document.querySelector(".search_box input")

let searchbox_fullwidth = document.querySelector(".searchbox_fullwidth")


search_box.addEventListener("click", () => {

  search_box.classList.add("opne_input")


  searchbox_fullwidth.style.transform = "scale(1)"


});


document.addEventListener("click", (e) => {


  if (searchbox_fullwidth.firstElementChild.contains(e.target) || search_box.contains(e.target)) {
    return
  }

  else {
    searchbox_fullwidth.style.transform = "scale(0)"
    search_box.classList.remove("opne_input")
  }


})



let headerseachbox_fullwidth = document.querySelector(".headerseachbox_fullwidth")

let headerrightsearch = document.querySelector(".headerrightsearch img")


headerrightsearch.addEventListener("click", () => {
  headerseachbox_fullwidth.style.display = "block"
})


document.addEventListener("click", (e) => {
  if (headerseachbox_fullwidth.firstElementChild.contains(e.target) || headerrightsearch.contains(e.target)) {
    return

  }

 else{
  headerseachbox_fullwidth.style.display = "none"
 }

})