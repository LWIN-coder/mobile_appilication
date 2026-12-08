"use strict";

document.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      selectTable();
      allClearLocalStorage();
    }
  },
  false
);

const confirm = new Audio("../sound/confirm.mp3");
const error = new Audio("../sound/error.mp3");
const save = new Audio("../sound/save.mp3");

// 音声を先頭から再生するヘルパー（連続クリック時の音切れ・重なり防止用）
function playSound(audio) {
  audio.currentTime = 0;
  audio.play().catch(function () {
    // 再生ブロック時のエラーを握りつぶす
  });
}

// 2. localStorageへの保存
function saveLocalStorage() {
  const saveBtn = document.getElementById("save");

  saveBtn.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      // 値の入力チェック
      if (key === "" || value === "") {
        playSound(error);
        Swal.fire({
          title: "Memo app",
          html: "Key、Memoはいずれも必須です。",
          type: "error",
          allowOutsideClick: false,
        });
        return;
      } else {
        let w_msg =
          "LocalStorageに<br>「" +
          key +
          " " +
          value +
          "」<br>を保存（save）しますか？";

        playSound(confirm);
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          // 確認ダイアログで「OK」を押されたとき、保存する
          if (result.value === true) {
            localStorage.setItem(key, value);

            viewStorage(); // LocalStorageからデータの取得とテーブルへ表示

            playSound(save);
            let w_msg =
              "LocalStorageに" +
              key +
              " " +
              value +
              "を保存（ほぞん）しました。";

            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

// 3. localStorageから選択されている行を削除
function delLocalStorage() {
  const del = document.getElementById("del");

  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      const chkbox1 = document.getElementsByName("chkbox1");
      const w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        const targets = [];

        for (let i = 0; i < chkbox1.length; i++) {
          if (chkbox1[i].checked) {
            const tr = chkbox1[i].closest("tr");
            const w_key = tr.cells[1].textContent.trim();
            const w_memo = tr.cells[2].textContent.trim();
            targets.push({ key: w_key, memo: w_memo });
          }
        }

        const targetListHtml = targets
          .map(function (item) {
            return "「" + item.key + " " + item.memo + "」";
          })
          .join("<br>");

        let w_msg =
          "LocalStorageから<br>" +
          targetListHtml +
          "<br>を削除（delete）しますか？";

        playSound(confirm);
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value) {
            for (let i = 0; i < targets.length; i++) {
              localStorage.removeItem(targets[i].key);
            }

            viewStorage(); // LocalStorageからのデータの取得とテーブルへ表示
            playSound(save);

            let w_msg =
              "LocalStorageから" +
              targets.length +
              "件を削除（delete）しました。";

            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );

  // // version-up5 add-str
  // D: table1にイベントリスナーを登録し、クリックイベントをキャッチする
  const table1 = document.getElementById("table1");
  table1.addEventListener(
    "click",
    function (e) {
      if (e.target.classList.contains("trash")) {
        const tr = e.target.closest("tr");
        const w_key = tr.cells[1].textContent.trim();
        const w_memo = tr.cells[2].textContent.trim();

        let w_msg =
          "LocalStorageから<br>「" +
          w_key +
          " " +
          w_memo +
          "」<br>を削除（delete）しますか？";

        playSound(confirm);
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            localStorage.removeItem(w_key);
            viewStorage();
            playSound(save);

            let w_msg =
              "LocalStorageから「" + w_key + "」を削除（delete）しました。";

            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });

            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
  // // version-up5 add-end
}

// 4. localStorageからすべて削除
function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");

  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();

      let w_msg =
        "LocalStorageのデータをすべて削除（all clear）します。<br>よろしいですか？";

      playSound(confirm);
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value) {
          localStorage.clear();

          viewStorage(); // LocalStorageからのデータの取得（しゅとく）とテーブルへ表示（ひょうじ）

          let w_msg = "LocalStorageのデータをすべて削除（all clear）しました。";
          playSound(save);
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });

          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}

// 5. テーブル選択
function selectTable() {
  const select = document.getElementById("select");

  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}

// 6. CheckBox選択
function selectCheckBox(mode) {
  let w_cnt = 0;

  const chkbox1 = document.getElementsByName("chkbox1");

  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        const tr = chkbox1[i].closest("tr");
        w_textKey = tr.cells[1].textContent.trim();
        w_textMemo = tr.cells[2].textContent.trim();
      }

      w_cnt++;
    }
  }

  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      playSound(error);
      Swal.fire({
        title: "Memo app",
        html: "１つ選択（select）してください。",
        type: "error",
        allowOutsideClick: false,
      });
      return 0;
    }
  }

  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      playSound(error);
      Swal.fire({
        title: "Memo app",
        html: "１つ以上選択（select）してください。",
        type: "error",
        allowOutsideClick: false,
      });
      return 0;
    }
  }
}

// 7. LocalStorageのデータ表示
function viewStorage() {
  const list = document.getElementById("list");

  while (list.rows[0]) {
    list.deleteRow(0);
  }

  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    // A: 変数:td4を定義し、tdタグを作る
    let td4 = document.createElement("td");

    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    // B: 「A」で作ったtdタグをtrタグに追加する
    tr.appendChild(td4);

    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";
    td2.textContent = w_key;
    td3.textContent = localStorage.getItem(w_key);
    // C: 「A」で作ったtdタグに、ゴミ箱のアイコンを表示する（クラス名: "trash"）
    td4.innerHTML = '<img src="img/trash.png" alt="削除" class="trash">';
  }

  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });
  $("#table1").trigger("update");
}
