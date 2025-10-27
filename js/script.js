document.querySelector("#frmMusicCds").addEventListener("submit", function (e) {
  e.preventDefault();

  const author = e.target.txtAuthor.value;
  const title = e.target.txtTitle.value;
  const year = parseInt(e.target.txtYear.value);

  const trNew = document.querySelector("#cdRow").content.cloneNode(true);
  trNew.querySelector("td:nth-of-type(1)").innerText = author;
  trNew.querySelector("td:nth-of-type(2)").innerText = title;
  trNew.querySelector("td:nth-of-type(3)").innerText = year;

  trNew.querySelector("img").addEventListener("click", function () {
    this.closest("tr").remove();
  });

  document.querySelector("table > tbody").appendChild(trNew);
  document.querySelector("table").classList.add("visible");

  this.reset();
});
