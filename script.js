const playerNameInput =
  document.getElementById("playerNameInput");

const areaInput =
  document.getElementById("areaInput");

const playerNamePreview =
  document.getElementById("playerNamePreview");

const areaPreview =
  document.getElementById("areaPreview");

playerNameInput.addEventListener("input", function () {
  if (playerNameInput.value === "") {
    playerNamePreview.textContent = "Player Name";
  } else {
    playerNamePreview.textContent =
      playerNameInput.value;
  }
});

areaInput.addEventListener("input", function () {
  if (areaInput.value === "") {
    areaPreview.textContent = "所属エリア";
  } else {
    areaPreview.textContent =
      areaInput.value;
  }
});

const mainGameInput =
  document.getElementById("mainGameInput");

const twitterInput =
  document.getElementById("twitterInput");

const mainGamePreview =
  document.getElementById("mainGamePreview");

const twitterPreview =
  document.getElementById("twitterPreview");

mainGameInput.addEventListener(
  "input",
  function () {

    if (mainGameInput.value === "") {
      mainGamePreview.textContent =
        "Main Game";
    } else {
      mainGamePreview.textContent =
        mainGameInput.value;
    }

  }
);

twitterInput.addEventListener(
  "input",
  function () {

    if (twitterInput.value === "") {
      twitterPreview.textContent =
        "@Twitter";
    } else {
      twitterPreview.textContent =
        twitterInput.value;
    }

  }
);

const iconInput =
  document.getElementById("iconInput");

const iconPreview =
  document.getElementById("iconPreview");

iconInput.addEventListener(
  "change",
  function () {

    const file =
      iconInput.files[0];

    if (!file) {
      return;
    }

    const imageUrl =
      URL.createObjectURL(file);

    iconPreview.src =
      imageUrl;

    iconPreview.style.display =
      "block";

  }
);