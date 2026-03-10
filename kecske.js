const KECSKE = "kepek/kecske2.png";
const KAPOSZTA = "kepek/kaposzta.png";
const FARKAS = "kepek/farkas.png";
const BALLISTA = [KAPOSZTA, FARKAS, KECSKE];
const JOBBLISTA = [];
const CSONAK = [];
let irany = true; // true == baloldal, false == jobboldal, csónak állapot

const BALPARTELEM = document.querySelector("#bal p");
const JOBBPARTELEM = document.querySelector("#jobb p");
const CSONAKELEM = document.querySelector("#csonak");
const BalraGomb = document.querySelector(".balra");
const jobbraGomb = document.querySelector(".jobbra");

BalraGomb.addEventListener("click", function () {
  irany = true;
  CSONAKELEM.style.backgroundPosition = "left";
  CSONAKELEM.style.justifyContent = "left";
});
jobbraGombGomb.addEventListener("click", function () {
  irany = false;
  CSONAKELEM.style.backgroundPosition = "right";
  CSONAKELEM.style.justifyContent = "right";
});

function megjelenit(lista = [], szuloElem = "", hely = "") {
  let htmlSzoveg = "";
  for (let index = 0; index < lista.length; index++) {
    htmlSzoveg += `<img src="${lista[index]}" alt="" id="${hely}_${index}"></img>`;
  }
  szuloElem.innerHTML += htmlSzoveg;
}

function init() {
  megjelenit(BALLISTA, BALPARTELEM, "b");
  megjelenit(JOBBLISTA, JOBBPARTELEM, "j");
  megjelenit(CSONAK, CSONAKELEM, "cs");
  esemenykezelo();
}
init();

function esemenykezelo() {
  const KEPELEMEK = document.querySelectorAll("img");
  console.log(KEPELEMEK);
  for (let index = 0; index < KEPELEMEK.length; index++) {
    KEPELEMEK[index].addEventListener("click", function (event) {
      console.log(event.target);
      let hely = event.target.id.split("_")[0];
      let i = event.target.id.split("_")[1];
      switch (hely) {
        case "b":
          CSONAK.push(BALLISTA[i]);
          BALLISTA.splice(i, 1);
          break;

        case "j":
          CSONAK.push(JOBBLISTA[i]);
          JOBBLISTA.splice(i, 1);
          break;
        case "cs":
          if (irany) {
            BALLISTALISTA.push(CSONAK[i]);
            CSONAK.splice(i, 1);
          } else {
            JOBBLISTA.push(CSONAK[i]);
            CSONAK.splice(i, 1);
          }

          break;
      }
      init();
    });
  }
}
