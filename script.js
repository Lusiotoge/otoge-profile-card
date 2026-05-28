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

const bgColorInput =
  document.getElementById("bgColorInput");

const lineColorInput =
  document.getElementById("lineColorInput");

const previewBox =
  document.querySelector(".preview-box");

bgColorInput.addEventListener(
  "input",
  function () {

    previewBox.style.background =
      bgColorInput.value;

  }
);

lineColorInput.addEventListener(
  "input",
  function () {

    previewBox.style.setProperty(
      "--line-color",
      lineColorInput.value
    );

  }
);

const maimaiRatingInput =
  document.getElementById(
    "maimaiRatingInput"
  );

const maimaiDanInput =
  document.getElementById(
    "maimaiDanInput"
  );

const maimaiVsInput =
  document.getElementById(
    "maimaiVsInput"
  );

const maimaiRatingPreview =
  document.getElementById(
    "maimaiRatingPreview"
  );

const maimaiDanPreview =
  document.getElementById(
    "maimaiDanPreview"
  );

const maimaiVsPreview =
  document.getElementById(
    "maimaiVsPreview"
  );

/* 更新 */
function updateMaimaiPreview() {

  if (
    maimaiRatingInput.value === ""
  ) {

    maimaiRatingPreview.textContent =
      "Rating --";

  } else {

    maimaiRatingPreview.textContent =
      "Rating " +
      maimaiRatingInput.value;

  }

  if (
    maimaiDanInput.value === ""
  ) {

    maimaiDanPreview.textContent =
      "Dani Class 初心者";

  } else {

    maimaiDanPreview.textContent =
      "段位 " +
      maimaiDanInput.value;

  }

  if (
    maimaiVsInput.value === ""
  ) {

    maimaiVsPreview.textContent =
      "オトモダチ対戦ランク --";

  } else {

    maimaiVsPreview.textContent =
      "オトモダチ対戦ランク " +
      maimaiVsInput.value;

  }

}

/* 入力監視 */
maimaiRatingInput.addEventListener(
  "input",
  updateMaimaiPreview
);

maimaiDanInput.addEventListener(
  "change",
  updateMaimaiPreview
);

maimaiVsInput.addEventListener(
  "input",
  updateMaimaiPreview
);

/* 最初に表示 */
updateMaimaiPreview();