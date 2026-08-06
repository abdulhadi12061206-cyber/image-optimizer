var fileInput = document.getElementById("fileInput");
var qual = document.getElementById("qual");
var qualNum = document.getElementById("qualNum");
var origSize = document.getElementById("origSize");
var newSize = document.getElementById("newSize");
var img = document.getElementById("img");
var dl = document.getElementById("dl");

var file;
var loadedImg = new Image();

fileInput.onchange = function() {
  file = fileInput.files[0];
  if (!file) return;

  origSize.innerHTML = Math.round(file.size / 1024) + " KB";

  var reader = new FileReader();
  reader.onload = function(e) {
    loadedImg.src = e.target.result;
    loadedImg.onload = function() {
      img.src = e.target.result;
      compress();
    }
  }
  reader.readAsDataURL(file);
}

qual.oninput = function() {
  qualNum.innerHTML = qual.value;
  if (file) compress();
}

function compress() {
  var canvas = document.createElement("canvas");
  canvas.width = loadedImg.width;
  canvas.height = loadedImg.height;

  var ctx = canvas.getContext("2d");
  ctx.drawImage(loadedImg, 0, 0);

  var q = qual.value / 100;

  canvas.toBlob(function(blob) {
    newSize.innerHTML = Math.round(blob.size / 1024) + " KB";
    var url = URL.createObjectURL(blob);
    dl.href = url;
    dl.download = "optimized.jpg";
  }, "image/jpeg", q);
}