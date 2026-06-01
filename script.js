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

    maimaiRatingPreview.style.textShadow =
      "0 0 6px #ffffff," +
      "0 0 12px #ff66cc," +
      "0 0 18px #ff99dd";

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

    chuniRatingPreview.style.textShadow =
      "0 0 6px #ffffff," +
      "0 0 12px #bb66ff," +
      "0 0 18px #d59cff";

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

/* =======================
   Ongeki レート色
======================= */
function setOngekiRatingColor(
  rating
) {

  ongekiRatingPreview.className =
    "";

  const text =
    "Rating " +
    rating;

  if (rating >= 22.000) {

    setRainbowText(
      ongekiRatingPreview,
      text,
      "2"
    );

    ongekiRatingPreview.classList.add(
      "glow-strong"
      );

      return;

  }

  /* 虹② */
  if (rating >= 21.000) {

    setRainbowText(
      ongekiRatingPreview,
      text,
      "2"
    );

    return;

  }

  if (rating >= 20.000) {

    setRainbowText(
      ongekiRatingPreview,
      text,
      "1"
    );

    ongekiRatingPreview.classList.add(
      "glow-strong"
    );

    return;

}

  /* 虹① */
  if (rating >= 19.000) {

    setRainbowText(
      ongekiRatingPreview,
      text,
      "1"
    );

    ongekiRatingPreview.classList.add(
      "glow-soft"
    );

    return;

  }

  /* 通常 */
  ongekiRatingPreview.textContent =
    text;

  if (rating < 4.000) {

    /* 水色 */
    ongekiRatingPreview.style.color =
      "#7dd3fc";

  } else if (
    rating < 7.000
  ) {

    /* 緑 */
    ongekiRatingPreview.style.color =
      "#22c55e";

  } else if (
    rating < 9.000
  ) {

    /* 橙 */
    ongekiRatingPreview.style.color =
      "#f97316";

  } else if (
    rating < 11.000
  ) {

    /* 赤 */
    ongekiRatingPreview.style.color =
      "#ef4444";

  } else if (
    rating < 13.000
  ) {

    /* 紫 */
    ongekiRatingPreview.style.color =
      "#a855f7";

  } else if (
    rating < 15.000
  ) {

    /* 銅 */
    ongekiRatingPreview.style.color =
      "#b87333";

  } else if (
    rating < 17.000
  ) {

    /* 銀 */
    ongekiRatingPreview.style.color =
      "#c0c0c0";

  } else if (
    rating < 18.000
  ) {

    /* 金 */
    ongekiRatingPreview.style.color =
      "#ffd700";

  } else if (
    rating < 19.000
  ) {

    /* 白金 */
    ongekiRatingPreview.style.color =
      "#f8fafc";

  }

}

const ongekiRatingInput =
  document.getElementById(
    "ongekiRating"
  );

const ongekiRatingPreview =
  document.getElementById(
    "ongekiRatingPreview"
  );

const ongekiLevelInput =
  document.getElementById(
    "ongekiLevel"
  );

const ongekiShooterPointInput =
  document.getElementById(
    "ongekiShooterPoint"
  );

const ongekiLevelPreview =
  document.getElementById(
    "ongekiLevelPreview"
  );

const ongekiShooterPreview =
  document.getElementById(
    "ongekiShooterPreview"
  );

ongekiRatingInput.addEventListener(
  "input",
  updateOngekiPreview
);

ongekiLevelInput.addEventListener(
  "input",
  updateOngekiPreview
);

ongekiShooterPointInput.addEventListener(
  "input",
  updateOngekiPreview
);

updateOngekiPreview();

function updateOngekiPreview() {

  if (
    ongekiRatingInput.value === ""
  ) {

    ongekiRatingPreview.textContent =
      "Rating --";

  } else {

    setOngekiRatingColor(
      Number(
        ongekiRatingInput.value
      )
    );

  }

  /* レベル */
  if (
    ongekiLevelInput.value === ""
  ) {

    ongekiLevelPreview.textContent =
      "プレイヤーレベル --";

  } else {

    ongekiLevelPreview.textContent =
      "プレイヤーレベル " +
      ongekiLevelInput.value;

  }

  /* シューター */
  if (
    ongekiShooterPointInput.value === ""
  ) {

    ongekiShooterPreview.textContent =
      "シューターランク --";

  } else {

    setShooterRank(
      Number(
        ongekiShooterPointInput.value
      )
    );

  }

}


function setShooterRank(
  point
) {

  let rank =
    "新入生";

  if (point >= 200) rank = "十級";
  if (point >= 500) rank = "九級";
  if (point >= 1000) rank = "八級";
  if (point >= 1500) rank = "七級";
  if (point >= 2000) rank = "六級";
  if (point >= 2500) rank = "五級";
  if (point >= 3000) rank = "四級";
  if (point >= 3500) rank = "三級";
  if (point >= 4000) rank = "二級";
  if (point >= 4500) rank = "一級";

  if (point >= 5000) rank = "初段";
  if (point >= 6000) rank = "二段";
  if (point >= 7000) rank = "三段";
  if (point >= 8000) rank = "四段";
  if (point >= 9000) rank = "五段";
  if (point >= 10000) rank = "六段";
  if (point >= 11000) rank = "七段";
  if (point >= 12000) rank = "八段";
  if (point >= 13000) rank = "九段";
  if (point >= 14000) rank = "十段";

  if (point >= 15000) rank = "奏伝";
  if (point >= 17000) rank = "奏華";
  if (point >= 19000) rank = "奏夢";
  if (point >= 20000) rank = "奏星";

  ongekiShooterPreview.textContent =
    "シューターランク " +
    rank +
    " (" +
    point +
    ")";

}