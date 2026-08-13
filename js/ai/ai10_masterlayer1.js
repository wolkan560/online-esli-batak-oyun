/* =====================================================
   AI-10
   MASTER LAYER 1
===================================================== */

BatakAI.prototype.masterLayer1 = function(state, player){

    const context =
        this.readGameContext(state, player);

    const auction =
        this.readAuction(state, player);

    const info =
        this.classifyHand(state, player);



//------------------------------------------------
// Mecburcu BEN
//------------------------------------------------

    if(context.amIMandatory){

        const partnerBid =
            typeof auction.partnerBid === "number";

        const leftBid =
            typeof auction.leftBid === "number";

        const rightBid =
            typeof auction.rightBid === "number";

        const opponentBid =
            leftBid || rightBid;

//------------------------------------------------
// Mecburcu BEN
// Herkes PAS
//------------------------------------------------

if(!partnerBid && !opponentBid){

    if(info.longestLength === 4)
        return this.fn4_MeMandatory_AllPassed(info, context, auction);

    if(info.longestLength === 5)
        return this.fn5_MeMandatory_AllPassed(info, context, auction);

    if(info.longestLength === 6)
        return this.fn6_MeMandatory_AllPassed(info, context, auction);

    return this.fn7_MeMandatory_AllPassed(info, context, auction);

}


//------------------------------------------------
// Mecburcu BEN
// Sadece Ortak konuştu
//------------------------------------------------

if (partnerBid && !opponentBid) {

    if (info.longestLength === 4) 
      return this.fn4_MeMandatory_PartnerBid(info, context, auction);    

    if (info.longestLength === 5) 
     return this.fn5_MeMandatory_PartnerBid(info, context, auction);   

    if (info.longestLength === 6) 
     return this.fn6_MeMandatory_PartnerBid(info, context, auction);    

    return this.fn7_MeMandatory_PartnerBid(info, context, auction);
}

//------------------------------------------------
// Mecburcu BEN
// Sadece Rakip konuştu
//------------------------------------------------

if(!partnerBid && opponentBid){

    if(info.longestLength === 4)
        return this.fn4_MeMandatory_OpponentBid(info, context, auction);

    if(info.longestLength === 5)
        return this.fn5_MeMandatory_OpponentBid(info, context, auction);

    if(info.longestLength === 6)
        return this.fn6_MeMandatory_OpponentBid(info, context, auction);

    return this.fn7_MeMandatory_OpponentBid(info, context, auction);

}

//------------------------------------------------
// Mecburcu BEN
// Ortak + Rakip konuştu
//------------------------------------------------

if(info.longestLength === 4)
    return this.fn4_MeMandatory_PartnerAndOpponentBid(info, context, auction);

if(info.longestLength === 5)
    return this.fn5_MeMandatory_PartnerAndOpponentBid(info, context, auction);

if(info.longestLength === 6)
    return this.fn6_MeMandatory_PartnerAndOpponentBid(info, context, auction);

return this.fn7_MeMandatory_PartnerAndOpponentBid(info, context, auction);

}

//------------------------------------------------
// Mecburcu ORTAĞIM
// Rakip konuştu
//------------------------------------------------

if(context.partnerMandatory){

    const opponentBid =
        typeof auction.leftBid === "number" ||
        typeof auction.rightBid === "number";

    if(opponentBid){

        if(info.longestLength === 4)
            return this.fn4_PartnerMandatory_OpponentBid(info, context, auction);

        if(info.longestLength === 5)
            return this.fn5_PartnerMandatory_OpponentBid(info, context, auction);

        if(info.longestLength === 6)
            return this.fn6_PartnerMandatory_OpponentBid(info, context, auction);

        return this.fn7_PartnerMandatory_OpponentBid(info, context, auction);

    }

//------------------------------------------------
// Mecburcu ORTAĞIM
// Rakip konuşmadı
//------------------------------------------------

if(info.longestLength === 4)
    return this.fn4_PartnerMandatory_NoOpponentBid(info, context, auction);

if(info.longestLength === 5)
    return this.fn5_PartnerMandatory_NoOpponentBid(info, context, auction);

if(info.longestLength === 6)
    return this.fn6_PartnerMandatory_NoOpponentBid(info, context, auction);

return this.fn7_PartnerMandatory_NoOpponentBid(info, context, auction);

}



//------------------------------------------------
// Mecburcu RAKİP
//------------------------------------------------

if(context.opponentMandatory){

    const partnerBid =
        typeof auction.partnerBid === "number";

    const leftBid =
        typeof auction.leftBid === "number";

    const rightBid =
        typeof auction.rightBid === "number";

    const opponentBid =
        leftBid || rightBid;

//------------------------------------------------
// Mecburcu RAKİP
// Kimse konuşmadı
//------------------------------------------------

if(!partnerBid && !opponentBid){

    if(info.longestLength === 4)
        return this.fn4_OpponentMandatory_NoBid(info, context, auction);

    if(info.longestLength === 5)
        return this.fn5_OpponentMandatory_NoBid(info, context, auction);

    if(info.longestLength === 6)
        return this.fn6_OpponentMandatory_NoBid(info, context, auction);

    return this.fn7_OpponentMandatory_NoBid(info, context, auction);

}

//------------------------------------------------
// Mecburcu RAKİP
// Sadece Ortak konuştu
//------------------------------------------------

if(partnerBid && !opponentBid){

    if(info.longestLength === 4)
        return this.fn4_OpponentMandatory_PartnerBid(info, context, auction);

    if(info.longestLength === 5)
        return this.fn5_OpponentMandatory_PartnerBid(info, context, auction);

    if(info.longestLength === 6)
        return this.fn6_OpponentMandatory_PartnerBid(info, context, auction);

    return this.fn7_OpponentMandatory_PartnerBid(info, context, auction);

}

//------------------------------------------------
// Mecburcu RAKİP
// Sadece Rakip konuştu
//------------------------------------------------

if(!partnerBid && opponentBid){

    if(info.longestLength === 4)
        return this.fn4_OpponentMandatory_OpponentBid(info, context, auction);

    if(info.longestLength === 5)
        return this.fn5_OpponentMandatory_OpponentBid(info, context, auction);

    if(info.longestLength === 6)
        return this.fn6_OpponentMandatory_OpponentBid(info, context, auction);

    return this.fn7_OpponentMandatory_OpponentBid(info, context, auction);

}

//------------------------------------------------
// Mecburcu RAKİP
// Ortak + Rakip konuştu
//------------------------------------------------

if(info.longestLength === 4)
    return this.fn4_OpponentMandatory_PartnerAndOpponentBid(info, context, auction);

if(info.longestLength === 5)
    return this.fn5_OpponentMandatory_PartnerAndOpponentBid(info, context, auction);

if(info.longestLength === 6)
    return this.fn6_OpponentMandatory_PartnerAndOpponentBid(info, context, auction);

return this.fn7_OpponentMandatory_PartnerAndOpponentBid(info, context, auction);

}

return "PASS";

};


/* =====================================================
   AI-10 PREVIEW
===================================================== */

BatakAI.prototype.previewLayer1 = function(state, player){

    const context =
        this.readGameContext(state, player);

    const auction =
        this.readAuction(state, player);

    const info =
        this.classifyHand(state, player);

    //--------------------------------
    // PREVIEW LOG
    //--------------------------------

    this.clearPreviewLog();

    const playerName =
        ["Kuzey","Doğu","Güney","Batı"][player];

    const motor =
        info.longestLength >= 7
            ? "AI09"
            : info.longestLength === 6
                ? "AI11"
                : info.longestLength === 5
                    ? "AI12"
                    : "AI13";

    this.addPreviewLog("Oyuncu : " + playerName);
    this.addPreviewLog("Motor : " + motor);
    this.addPreviewLog("Koz : " + info.longestLength);



    console.clear();

    console.log(
        "Oyuncu :",
        ["Kuzey","Doğu","Güney","Batı"][player]
    );

    console.log("========== AI PREVIEW ==========");

    console.log(
        "Mecburcu :",
        context.amIMandatory
            ? "BEN"
            : context.partnerMandatory
                ? "ORTAĞIM"
                : "RAKİP"
    );

    console.log("");
    console.log("İhale Geçmişi");

    const names = [
        "Kuzey",
        "Doğu",
        "Güney",
        "Batı"
    ];

    const order = [3,2,1];

    order.forEach(i=>{

        if(state.bid.passed[i]){

            console.log(names[i] + " : PAS");

        }else if(typeof state.bid.bids[i] === "number"){

            console.log(
                names[i] + " : " +
                state.bid.bids[i]
            );

        }

    });

    console.log("");

    console.log(
        "Uzun Koz : " +
        info.longestLength
    );

console.log(
    "Seçilen Motor :",
    info.longestLength >= 7
        ? "AI09"
        : info.longestLength === 6
            ? "AI11"
            : info.longestLength === 5
                ? "AI12"
                : info.longestLength === 4
                    ? "AI13"
                    : "EMPTY"
);

    console.log("");

    console.log(
        "Son Konuşan :",
        typeof auction.highestPlayer === "number"
            ? names[auction.highestPlayer]
            : "HENÜZ YOK"
    );

    console.log(
        "Son Teklif :",
        auction.highestBid
    );

    console.log("");

    //------------------------------------------------
    // Mecburcu ORTAĞIM
    //------------------------------------------------

    if(context.partnerMandatory){

        const opponentBid =
            typeof auction.leftBid === "number" ||
            typeof auction.rightBid === "number";

        if(opponentBid){

            console.log("Senaryo : Mecburcu ORTAĞIM - Rakip konuştu");

        }else{

            console.log("Senaryo : Mecburcu ORTAĞIM - Rakip konuşmadı");

        }

        console.log("");

    }



    //------------------------------------------------
    // Mecburcu RAKİP
    //------------------------------------------------

    if(context.opponentMandatory){

        const partnerBid =
            typeof auction.partnerBid === "number";

        const opponentBid =
            typeof auction.leftBid === "number" ||
            typeof auction.rightBid === "number";

        if(!partnerBid && !opponentBid){

            console.log("Senaryo : Mecburcu RAKİP - Kimse konuşmadı");

        }else if(partnerBid && !opponentBid){

            console.log("Senaryo : Mecburcu RAKİP - Sadece Ortak konuştu");

        }else if(!partnerBid && opponentBid){

            console.log("Senaryo : Mecburcu RAKİP - Sadece Rakip konuştu");

        }else{

            console.log("Senaryo : Mecburcu RAKİP - Ortak + Rakip konuştu");

        }

        console.log("");

    }

};


BatakAI.prototype.clearPreviewLog = function(){

    this.previewLog = [];

    this.renderAILogs();

};

BatakAI.prototype.clearDecisionLog = function(){

    this.decisionLog = [];

    this.renderAILogs();

};

BatakAI.prototype.addPreviewLog = function(text){

    this.previewLog.push(text);

    this.renderAILogs();

};

BatakAI.prototype.addDecisionLog = function(text){

    this.decisionLog.push(text);

    this.renderAILogs();

};

BatakAI.prototype.renderAILogs = function(){

    let report = "";

    report += "<b>AI PREVIEW</b><br>";
    report += "────────────────────<br><br>";

    if(this.previewLog.length){

        report += this.previewLog.join("<br>");

    }else{

        report += "Hazır...";

    }

    report += "<br><br>";

    report += "<b>AI KARAR GÜNLÜĞÜ</b><br>";
    report += "────────────────────<br><br>";

    if(this.decisionLog.length){

        report += this.decisionLog.join("<br>");

    }else{

        report += "Henüz karar verilmedi.";

    }

    this.updatePanel(report);

};
