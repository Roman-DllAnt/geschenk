

function check(id, wanted) {
    if (document.getElementById("frage"+id).value.toLowerCase().trim()===wanted.toLowerCase()) {
        document.getElementById("frage"+id+"_effect").hidden = false;
        document.getElementById("frage"+(id+1)+"_div").hidden = false;
    }
}

function openLoot() {
    document.getElementById("more_screen").hidden = false;
}

function pickClear(pick) {
    if (pick=="weg") {
        document.getElementById("gutschein").hidden = false;
        document.getElementById("more_screen").hidden = true;
    } else {
        document.getElementById("more_screen_noo").hidden = false;
    }
}
