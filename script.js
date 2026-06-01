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

    setMaimaiRatingColor(
      Number(
        maimaiRatingInput.value
      )
    );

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

/* =========================
   CHUNITHM
========================= */

const chuniRatingInput =
  document.getElementById(
    "chuniRating"
  );

const chuniClassInput =
  document.getElementById(
    "chuniClass"
  );

const chuniRatingPreview =
  document.getElementById(
    "chuniRatingPreview"
  );

const chuniClassPreview =
  document.getElementById(
    "chuniClassPreview"
  );

/* 更新 */
function updateChuniPreview() {

 if (
    chuniRatingInput.value === ""
  ) {

    chuniRatingPreview.textContent =
      "Rating --";

  } else {

    setChuniRatingColor(
      Number(
        chuniRatingInput.value
      )
    );

  }

  if (
    chuniClassInput.value === ""
  ) {

    chuniClassPreview.textContent =
      "CLASS --";

  } else {

    chuniClassPreview.textContent =
      "CLASS " +
      chuniClassInput.value;

  }

}

/* 入力監視 */
chuniRatingInput.addEventListener(
  "input",
  updateChuniPreview
);

chuniClassInput.addEventListener(
  "input",
  updateChuniPreview
);

/* 最初に表示 */
updateChuniPreview();

/* 最初に表示 */
updateMaimaiPreview();



/* =======================
   虹文字
======================= */
function setRainbowText(
  element,
  text,
  pattern
) {

  element.innerHTML = "";

  const colors =
    pattern === "2"
      ? [
          "rainbow-bold-1",
          "rainbow-bold-2",
          "rainbow-bold-3",
          "rainbow-bold-4",
          "rainbow-bold-5",
          "rainbow-bold-6"
        ]
      : [
          "rainbow-soft-1",
          "rainbow-soft-2",
          "rainbow-soft-3",
          "rainbow-soft-4",
          "rainbow-soft-5",
          "rainbow-soft-6"
        ];

  for (
    let i = 0;
    i < text.length;
    i++
  ) {

    const span =
      document.createElement(
        "span"
      );

    span.textContent =
      text[i];

    span.classList.add(
      "rainbow-char"
    );

    span.classList.add(
      colors[
        i % colors.length
      ]
    );

    element.appendChild(
      span
    );

  }

}


/* =======================
   maimai レート色
======================= */
function setMaimaiRatingColor(
  rating
) {

  maimaiRatingPreview.className =
    "";

  const text =
    "Rating " +
    rating;

  /* 虹② */
  if (rating >= 16000) {

    setRainbowText(
      maimaiRatingPreview,
      text,
      "2"
    );

    return;

  }

  /* 虹① */
  if (rating >= 15000) {

    setRainbowText(
      maimaiRatingPreview,
      text,
      "1"
    );

    return;

  }

  /* 普通色 */
  maimaiRatingPreview.textContent =
    text;

  if (rating <= 999) {

    maimaiRatingPreview.style.color =
      "#b0c4de";

  } else if (
    rating <= 1999
  ) {

    maimaiRatingPreview.style.color =
      "#4169e1";

  } else if (
    rating <= 3999
  ) {

    maimaiRatingPreview.style.color =
      "#32cd32";

  } else if (
    rating <= 6999
  ) {

    maimaiRatingPreview.style.color =
      "#ffff00";

  } else if (
    rating <= 9999
  ) {

    maimaiRatingPreview.style.color =
      "#dc143c";

  } else if (
    rating <= 11999
  ) {

    maimaiRatingPreview.style.color =
      "#9400d3";

  } else if (
    rating <= 12999
  ) {

    maimaiRatingPreview.style.color =
      "#ac6b25";

  } else if (
    rating <= 13999
  ) {

    maimaiRatingPreview.style.color =
      "#c9caca";

  } else if (
    rating <= 14499
  ) {

    maimaiRatingPreview.style.color =
      "#f6ae54";

  } else {

    maimaiRatingPreview.style.color =
      "#e9dacb";

  }

}

/* =======================
   CHUNITHM レート色
======================= */
function setChuniRatingColor(
  rating
) {

  chuniRatingPreview.className =
    "";

  const text =
    "Rating " +
    rating;

  /* 虹② */
  if (rating >= 17.00) {

    setRainbowText(
      chuniRatingPreview,
      text,
      "2"
    );

    return;

  }

  /* 虹① */
  if (rating >= 16.00) {

    setRainbowText(
      chuniRatingPreview,
      text,
      "1"
    );

    return;

  }

  /* 通常 */
  chuniRatingPreview.textContent =
    text;

  if (rating < 4.00) {

    chuniRatingPreview.style.color =
      "#00ff00";

  } else if (
    rating < 7.00
  ) {

    chuniRatingPreview.style.color =
      "#ff7f00";

  } else if (
    rating < 10.00
  ) {

    chuniRatingPreview.style.color =
      "#ff0000";

  } else if (
    rating < 12.00
  ) {

    chuniRatingPreview.style.color =
      "#7f00ff";

  } else if (
    rating < 13.25
  ) {

    chuniRatingPreview.style.color =
      "#ac6b25";

  } else if (
    rating < 14.50
  ) {

    chuniRatingPreview.style.color =
      "#c9caca";

  } else if (
    rating < 15.25
  ) {

    chuniRatingPreview.style.color =
      "#f6ae54";

  } else {

    chuniRatingPreview.style.color =
      "#e9dacb";

  }

}