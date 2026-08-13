/* =====================================================
   AI-13
   4 KOZ
===================================================== */

//------------------------------------------------
// Mecburcu BEN
// Herkes PAS
//------------------------------------------------

BatakAI.prototype.fn4_MeMandatory_AllPassed = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Herkes PAS");

    console.log(">>> 4 koz Herkes PAS");

    const bid =
        this.getMandatoryBid(info);

    this.addDecisionLog("KARAR : " + bid);

    return bid;

};

//------------------------------------------------
// Mecburcu BEN
// Ortak konuştu
//------------------------------------------------

BatakAI.prototype.fn4_MeMandatory_PartnerBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Ortak konuştu");

    console.log(">>> 4 koz Mecburcu BEN - Ortak konuştu");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu BEN
// Sadece Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn4_MeMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Sadece Rakip konuştu");

    console.log(">>> 4 koz Mecburcu BEN - Sadece Rakip konuştu");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu BEN
// Ortak + Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn4_MeMandatory_PartnerAndOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Ortak + Rakip konuştu");

    console.log(">>> 4 koz Mecburcu BEN - Ortak + Rakip konuştu");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu ORTAĞIM
// Rakip konuşmadı
//------------------------------------------------

BatakAI.prototype.fn4_PartnerMandatory_NoOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu ORTAĞIM - Rakip konuşmadı");

    console.log(">>> 4 koz Mecburcu ORTAĞIM - Rakip konuşmadı");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu ORTAĞIM
// Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn4_PartnerMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu ORTAĞIM - Rakip konuştu");

    console.log(">>> 4 koz Mecburcu ORTAĞIM - Rakip konuştu");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu RAKİP
// Kimse konuşmadı
//------------------------------------------------

BatakAI.prototype.fn4_OpponentMandatory_NoBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Kimse konuşmadı");

    console.log(">>> 4 koz Mecburcu RAKİP - Kimse konuşmadı");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu RAKİP
// Sadece Ortak konuştu
//------------------------------------------------

BatakAI.prototype.fn4_OpponentMandatory_PartnerBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Sadece Ortak konuştu");

    console.log(">>> 4 koz Mecburcu RAKİP - Sadece Ortak konuştu");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu RAKİP
// Sadece Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn4_OpponentMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Sadece Rakip konuştu");

    console.log(">>> 4 koz Mecburcu RAKİP - Sadece Rakip konuştu");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu RAKİP
// Ortak + Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn4_OpponentMandatory_PartnerAndOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI13");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Ortak + Rakip konuştu");

    console.log(">>> 4 koz Mecburcu RAKİP - Ortak + Rakip konuştu");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};