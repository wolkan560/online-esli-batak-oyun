BatakAI.prototype.showEstimateTooltip = function(player, hand, e){

    const own = this.estimateTricks(hand);
    const opp = this.estimateTricks(hand, true);

let html = `
<div style="display:flex;gap:30px;align-items:flex-start;">
<div>
<b style="color:#57ff7a;">🟢 Koz Bende</b><br>
♥ ${own.suits.H.combo} (${own.suits.H.length}) = ${own.suits.H.value.toFixed(1)}<br>
♠ ${own.suits.S.combo} (${own.suits.S.length}) = ${own.suits.S.value.toFixed(1)}<br>
♦ ${own.suits.D.combo} (${own.suits.D.length}) = ${own.suits.D.value.toFixed(1)}<br>
♣ ${own.suits.C.combo} (${own.suits.C.length}) = ${own.suits.C.value.toFixed(1)}<br>
<b>Toplam : ${own.total.toFixed(1)}</b>
</div>

<div>
<b style="color:#ff6666;">🔴 Koz Rakipte</b><br>
♥ ${opp.suits.H.combo} (${opp.suits.H.length}) = ${opp.suits.H.value.toFixed(1)}<br>
♠ ${opp.suits.S.combo} (${opp.suits.S.length}) = ${opp.suits.S.value.toFixed(1)}<br>
♦ ${opp.suits.D.combo} (${opp.suits.D.length}) = ${opp.suits.D.value.toFixed(1)}<br>
♣ ${opp.suits.C.combo} (${opp.suits.C.length}) = ${opp.suits.C.value.toFixed(1)}<br>
<b>Toplam : ${opp.total.toFixed(1)}</b>
</div>
</div>`;

    const div = document.getElementById("aiHoverPanel");

    div.innerHTML = html;

    div.style.display = "block";

   let left;
let top;

if(player === 0){ // Kuzey

    left = e.clientX - div.offsetWidth - 15;
    top  = e.clientY + 15;

}
else if(player === 1){ // Doğu

    left = e.clientX - div.offsetWidth - 15;
    top  = e.clientY - div.offsetHeight - 15;

}
else if(player === 2){ // Güney

    left = e.clientX - div.offsetWidth - 15;
    top  = e.clientY - div.offsetHeight - 15;

}
else{ // Batı

    left = e.clientX + 15;
    top  = e.clientY - div.offsetHeight - 15;

}

div.style.left = left + "px";
div.style.top  = top + "px";

};

BatakAI.prototype.hideEstimateTooltip = function(){

    document.getElementById("aiHoverPanel").style.display = "none";

};