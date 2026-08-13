/* =====================================================
   AI09
   7 KOZ
===================================================== */

//------------------------------------------------
// Mecburcu BEN
// Herkes PAS
//------------------------------------------------

BatakAI.prototype.fn7_MeMandatory_AllPassed = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Herkes PAS");

    console.log(">>> 7+ koz Herkes PAS");

    const bid =
        this.getMandatoryBid(info);

    this.addDecisionLog("Mecburi ihale hesabı");
    this.addDecisionLog("KARAR : " + bid);

    return bid;

};

//------------------------------------------------
// Mecburcu BEN
// Ortak konuştu
//------------------------------------------------

BatakAI.prototype.fn7_MeMandatory_PartnerBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Ortak konuştu");

    console.log(">>> 7+ koz Mecburcu BEN - Ortak konuştu");

    const partnerBid =
        auction.partnerBid;

    const targetBid =
        partnerBid + 1;

    console.log("Ortağın İhalesi :", partnerBid);
    console.log("Söylemem Gereken :", targetBid);

    this.addDecisionLog("Ortağın İhalesi : " + partnerBid);
    this.addDecisionLog("Söylemem Gereken : " + targetBid);

    const need =
        Number((targetBid - info.ownEstimate).toFixed(1));

    console.log("El Gücüm :", info.ownEstimate);
    console.log("Hedefe Uzaklığım :", need);

    this.addDecisionLog("El Gücüm : " + info.ownEstimate.toFixed(1));
    this.addDecisionLog("Hedefe Uzaklık : " + need);

    //--------------------------------
    // Hedefe uzaklık
    //--------------------------------

    if(need >= 2.1){

        console.log(">>> Hedef çok uzak");

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //--------------------------------
    // Hedefe çok yakın
    //--------------------------------

    if(need <= 1){

        console.log(">>> Hedefe çok yakın");

        this.addDecisionLog("Hedefe çok yakın.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    //--------------------------------
    // 1 ile 2 arasında
    //--------------------------------

    const outsideTrump =
        Math.round((info.ownEstimate - info.trumpValue) * 10) / 10;

    console.log("Toplam Güç :", info.ownEstimate);
    console.log("Koz Gücü :", info.trumpValue);
    console.log("Koz Hariç Güç :", outsideTrump);

    this.addDecisionLog("Toplam Güç : " + info.ownEstimate.toFixed(1));
    this.addDecisionLog("Koz Gücü : " + info.trumpValue.toFixed(1));
    this.addDecisionLog("Koz Hariç Güç : " + outsideTrump.toFixed(1));

    //--------------------------------
    // Koz hariç güce göre karar
    //--------------------------------

    if(outsideTrump < 2.1){

        console.log(">>> Koz hariç güç düşük");

        this.addDecisionLog("Koz hariç güç düşük.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    console.log(">>> Koz hariç güç yüksek");

    this.addDecisionLog("Koz hariç güç yüksek.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};


//------------------------------------------------
// Mecburcu BEN
// Sadece Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn7_MeMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Sadece Rakip konuştu");

    console.log(">>> 7+ koz Mecburcu BEN - Sadece Rakip konuştu");

    const targetBid =
        auction.highestBid + 1;

    this.addDecisionLog("Rakibin İhalesi : " + auction.highestBid);
    this.addDecisionLog("Söylemem Gereken : " + targetBid);
    this.addDecisionLog("El Gücüm : " + info.ownEstimate.toFixed(1));

    //--------------------------------
    // Tek başıma yetiyor
    //--------------------------------

    if(info.ownEstimate >= targetBid){

        console.log(">>> El tek başına yetiyor");

        this.addDecisionLog("Tek başıma yetiyor.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

//--------------------------------
// Hedefe uzaklık
//--------------------------------

const need =
    Number((targetBid - info.ownEstimate).toFixed(1));

this.addDecisionLog("Hedefe Uzaklık : " + need);

//--------------------------------
// AKQJ avantajı
//--------------------------------

if(info.hasAKQJ){

    this.addDecisionLog("Koz Kombosu : AKQJ");

    if(need <= 2){

        this.addDecisionLog("AKQJ sayesinde hedefe ulaşıyorum.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

}

//--------------------------------
// Normal karar
//--------------------------------

if(need > 1.6){

    this.addDecisionLog("Hedef çok uzak.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

}

this.addDecisionLog("Hedefe yeterince yakın.");
this.addDecisionLog("KARAR : " + targetBid);

return targetBid;

};


//------------------------------------------------
// Mecburcu BEN
// Ortak + Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn7_MeMandatory_PartnerAndOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Ortak + Rakip konuştu");

    console.log(">>> 7+ koz Mecburcu BEN - Ortak + Rakip konuştu");

    //------------------------------------------------
    // Son teklifi ortak verdiyse
    //------------------------------------------------

    if(auction.highestPlayer === auction.partner){

        console.log(">>> Son konuşan ORTAK");

        this.addDecisionLog("Son konuşan : ORTAK");
        this.addDecisionLog("AI09 Partner fonksiyonuna yönlendirildi.");

        return this.fn7_MeMandatory_PartnerBid(
            info,
            context,
            auction
        );

    }

    //------------------------------------------------
    // Son teklifi rakip verdiyse
    //------------------------------------------------

    console.log(">>> Son konuşan RAKİP");

    this.addDecisionLog("Son konuşan : RAKİP");

    const targetBid =
        auction.highestBid + 1;

    this.addDecisionLog("Rakibin İhalesi : " + auction.highestBid);
    this.addDecisionLog("Söylemem Gereken : " + targetBid);
    this.addDecisionLog("El Gücüm : " + info.ownEstimate.toFixed(1));

    //--------------------------------
    // Tek başıma yetiyor mu?
    //--------------------------------

    if(info.ownEstimate >= targetBid){

        this.addDecisionLog("Tek başıma yetiyor.");
        this.addDecisionLog("KARAR : " + Math.floor(info.ownEstimate));

        return Math.floor(info.ownEstimate);

    }

    //--------------------------------
    // Ortak katkısı
    //--------------------------------

    const totalPower =
        info.ownEstimate + 2.5;

    this.addDecisionLog("Ortak Katkısı : 2.5");
    this.addDecisionLog("Toplam Tahmini Güç : " + totalPower.toFixed(1));

    if(totalPower >= targetBid){

        this.addDecisionLog("Toplam güç yeterli.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    this.addDecisionLog("Toplam güç yetersiz.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu ORTAĞIM
// Rakip konuşmadı
//------------------------------------------------

BatakAI.prototype.fn7_PartnerMandatory_NoOpponentBid = function(info){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu ORTAĞIM - Rakip konuşmadı");

    console.log(">>> 7+ koz Mecburcu ORTAĞIM - Rakip konuşmadı");

//------------------------------------------------
// Ham güç kontrolü
//------------------------------------------------

let power;

if(info.ownEstimate >= 10){

    console.log("Ham Güç :", info.ownEstimate);

    this.addDecisionLog("Ham Güç : " + info.ownEstimate.toFixed(1));
    this.addDecisionLog("Ham güç 10+, bonus uygulanmadı.");

    power = Number(info.ownEstimate.toFixed(1));

}else{

    //------------------------------------------------
    // Dağılım bonusu
    //------------------------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 7 && lengths[1] === 4)
        bonus = 0.2;
    else if(lengths[0] === 7 && lengths[1] === 5)
        bonus = 0.4;
    else if(lengths[0] === 7 && lengths[1] === 6)
        bonus = 0.6;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    power =
        Number((info.ownEstimate + bonus).toFixed(1));

}

console.log("Toplam Güç :", power);

this.addDecisionLog("Toplam Güç : " + power);

    if(power >= 13){

        this.addDecisionLog("KARAR : 13");

        return 13;

    }

    if(power >= 11.9){

        this.addDecisionLog("KARAR : 12");

        return 12;

    }

    if(power >= 10.8){

        this.addDecisionLog("KARAR : 11");

        return 11;

    }

    if(power >= 9.6){

        this.addDecisionLog("KARAR : 10");

        return 10;

    }

    if(power >= 8.5){

        this.addDecisionLog("KARAR : 9");

        return 9;

    }

    if(power >= 4.7){

        this.addDecisionLog("KARAR : 8");

        return 8;

    }

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};


//------------------------------------------------
// Mecburcu ORTAĞIM
// Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn7_PartnerMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu ORTAĞIM - Rakip konuştu");

    console.log(">>> 7+ koz Mecburcu ORTAĞIM - Rakip konuştu");

    const targetBid =
        auction.highestBid + 1;

    this.addDecisionLog("Rakibin İhalesi : " + auction.highestBid);
    this.addDecisionLog("Söylemem Gereken : " + targetBid);
    this.addDecisionLog("El Gücüm : " + info.ownEstimate.toFixed(1));

    //--------------------------------
    // Tek başıma yetiyor
    //--------------------------------

    if(info.ownEstimate >= targetBid){

        console.log(">>> El tek başına yetiyor");

        this.addDecisionLog("Tek başıma yetiyor.");
        this.addDecisionLog("KARAR : " + Math.floor(info.ownEstimate));

        return Math.floor(info.ownEstimate);

    }

    //--------------------------------
    // Hedefe uzaklık
    //--------------------------------

    const need =
        Number((targetBid - info.ownEstimate).toFixed(1));

    console.log("Hedefe Uzaklığım :", need);

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    if(need > 1.6){

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    this.addDecisionLog("Hedefe yeterince yakın.");
    this.addDecisionLog("KARAR : " + targetBid);

    return targetBid;

};


//------------------------------------------------
// Mecburcu RAKİP
// Kimse konuşmadı
//------------------------------------------------

BatakAI.prototype.fn7_OpponentMandatory_NoBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Kimse konuşmadı");

    console.log(">>> 7+ koz Mecburcu RAKİP - Kimse konuşmadı");

//------------------------------------------------
// Ham güç kontrolü
//------------------------------------------------

let power;

if(info.ownEstimate >= 10){

    console.log("Ham Güç :", info.ownEstimate);

    this.addDecisionLog("Ham Güç : " + info.ownEstimate.toFixed(1));
    this.addDecisionLog("Ham güç 10+, bonus uygulanmadı.");

    power = Number(info.ownEstimate.toFixed(1));

}else{

    //------------------------------------------------
    // Dağılım bonusu
    //------------------------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 7 && lengths[1] === 4)
        bonus = 0.2;
    else if(lengths[0] === 7 && lengths[1] === 5)
        bonus = 0.4;
    else if(lengths[0] === 7 && lengths[1] === 6)
        bonus = 0.6;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    power =
        Number((info.ownEstimate + bonus).toFixed(1));

}

console.log("Toplam Güç :", power);

this.addDecisionLog("Toplam Güç : " + power);

    if(power >= 13){

        this.addDecisionLog("KARAR : 13");
        return 13;

    }

    if(power >= 11.9){

        this.addDecisionLog("KARAR : 12");
        return 12;

    }

    if(power >= 10.9){

        this.addDecisionLog("KARAR : 11");
        return 11;

    }

    if(power >= 9.7){

        this.addDecisionLog("KARAR : 10");
        return 10;

    }

    if(power >= 8.6){

        this.addDecisionLog("KARAR : 9");
        return 9;

    }

    if(power >= 6){

        this.addDecisionLog("KARAR : 8");
        return 8;

    }

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu RAKİP
// Sadece Ortak konuştu
//------------------------------------------------

BatakAI.prototype.fn7_OpponentMandatory_PartnerBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Sadece Ortak konuştu");

    console.log(">>> 7+ koz Mecburcu RAKİP - Ortak konuştu");

    const partnerBid =
        auction.partnerBid;

    const targetBid =
        partnerBid + 1;

    console.log("Ortağın İhalesi :", partnerBid);
    console.log("Söylemem Gereken :", targetBid);

    this.addDecisionLog("Ortağın İhalesi : " + partnerBid);
    this.addDecisionLog("Söylemem Gereken : " + targetBid);
    this.addDecisionLog("El Gücüm : " + info.ownEstimate.toFixed(1));

    const need =
        Number((targetBid - info.ownEstimate).toFixed(1));

    console.log("El Gücüm :", info.ownEstimate);
    console.log("Hedefe Uzaklığım :", need);

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    //--------------------------------
    // Hedef çok uzak
    //--------------------------------

    if(need >= 2.1){

        console.log(">>> Hedef çok uzak");

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //--------------------------------
    // El hedefi rahat geçiyor
    //--------------------------------

    if(need <= -1){

        console.log(">>> El hedefi rahat geçiyor");

        this.addDecisionLog("El hedefi rahat geçiyor.");
        this.addDecisionLog("KARAR : " + Math.floor(info.ownEstimate));

        return Math.floor(info.ownEstimate);

    }

    //--------------------------------
    // Hedefe çok yakın
    //--------------------------------

    if(need >= -1 && need <= 1){

        console.log(">>> Hedefe çok yakın");

        this.addDecisionLog("Hedefe çok yakın.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    //--------------------------------
    // Koz hariç güç
    //--------------------------------

    const outsideTrump =
        Number((info.ownEstimate - info.trumpValue).toFixed(1));

    console.log("Toplam Güç :", info.ownEstimate);
    console.log("Koz Gücü :", info.trumpValue);
    console.log("Koz Hariç Güç :", outsideTrump);

    this.addDecisionLog("Koz Gücü : " + info.trumpValue.toFixed(1));
    this.addDecisionLog("Koz Hariç Güç : " + outsideTrump);

    if(outsideTrump < 2.1){

        console.log(">>> Koz hariç güç düşük");

        this.addDecisionLog("Koz hariç güç düşük.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    console.log(">>> Koz hariç güç yüksek");

    this.addDecisionLog("Koz hariç güç yüksek.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};


//------------------------------------------------
// Mecburcu RAKİP
// Sadece Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn7_OpponentMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Sadece Rakip konuştu");

    console.log(">>> 7+ koz Mecburcu RAKİP - Sadece Rakip konuştu");

    const targetBid =
        auction.highestBid + 1;

    this.addDecisionLog("Rakibin İhalesi : " + auction.highestBid);
    this.addDecisionLog("Söylemem Gereken : " + targetBid);
    this.addDecisionLog("El Gücüm : " + info.ownEstimate.toFixed(1));

    //--------------------------------
    // Tek başıma yetiyor
    //--------------------------------

    if(info.ownEstimate >= targetBid){

        this.addDecisionLog("Tek başıma yetiyor.");
        this.addDecisionLog("KARAR : " + Math.floor(info.ownEstimate));

        return Math.floor(info.ownEstimate);

    }

    //--------------------------------
    // Hedefe uzaklık
    //--------------------------------

    const need =
        Number((targetBid - info.ownEstimate).toFixed(1));

    console.log("Hedefe Uzaklığım :", need);

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    if(need > 1.6){

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    this.addDecisionLog("Hedefe yeterince yakın.");
    this.addDecisionLog("KARAR : " + targetBid);

    return targetBid;

};


//------------------------------------------------
// Mecburcu RAKİP
// Ortak + Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn7_OpponentMandatory_PartnerAndOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI09");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Ortak + Rakip konuştu");
    this.addDecisionLog("AI09 -> fn7_MeMandatory_PartnerAndOpponentBid yönlendiriliyor.");

    console.log(">>> 7+ koz Mecburcu RAKİP - Ortak + Rakip konuştu");

    return this.fn7_MeMandatory_PartnerAndOpponentBid(
        info,
        context,
        auction
    );

};