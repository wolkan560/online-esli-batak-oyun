/* =====================================================
   AI-12
   5 KOZ İHALE MOTORU

   Sadece 5 koz eller için çalışır.
    6 ai11_trump6.js , 7 ve üzeri kozlar ai09_trump7.js tarafından yönetilir.
===================================================== */

//------------------------------------------------
// Mecburcu BEN
// Herkes PAS
//------------------------------------------------

BatakAI.prototype.fn5_MeMandatory_AllPassed = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Herkes PAS");

    console.log(">>> 5 koz Herkes PAS");

    const bid =
        this.getMandatoryBid(info);

    this.addDecisionLog("Mecburi ihale hesabı");
    this.addDecisionLog("KARAR : " + bid);

    return bid;

};

//------------------------------------------------
// Mecburcu BEN
// Sadece Ortak konuştu
//------------------------------------------------

BatakAI.prototype.fn5_MeMandatory_PartnerBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Sadece Ortak konuştu");

    console.log(">>> 5 koz Mecburcu BEN - Ortak konuştu fonksiyonuyum");

    this.addDecisionLog("Ortak konuştu.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};


//------------------------------------------------
// Mecburcu BEN
// Sadece Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn5_MeMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Sadece Rakip konuştu");

    console.log(">>> 5 koz Mecburcu BEN - Sadece Rakip konuştu");

    const targetBid =
        auction.highestBid + 1;

    console.log("Rakibin İhalesi :", auction.highestBid);
    console.log("Söylemem Gereken :", targetBid);
    console.log("El Gücüm :", info.ownEstimate);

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
    // Dağılım bonusu
    //--------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 5 && lengths[1] === 5)
        bonus = 0.3;
    else if(lengths[0] === 5 && lengths[1] === 4)
        bonus = 0.2;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //--------------------------------
    // Bonuslu güç
    //--------------------------------

    const totalPower =
        Number((info.ownEstimate + bonus).toFixed(1));

    console.log("Bonuslu Güç :", totalPower);

    this.addDecisionLog("Bonuslu Güç : " + totalPower);

    //--------------------------------
    // Hedefe uzaklık
    //--------------------------------

    const need =
        Number((targetBid - totalPower).toFixed(1));

    console.log("Hedefe Uzaklığım :", need);

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    //--------------------------------
    // Karar
    //--------------------------------

    if(need < 2.4){

        console.log(">>> Hedefe yeterince yakın");

        this.addDecisionLog("Hedefe yeterince yakın.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    console.log(">>> Hedef çok uzak");

    this.addDecisionLog("Hedef çok uzak.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu BEN
// Ortak + Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn5_MeMandatory_PartnerAndOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Ortak + Rakip konuştu");

    console.log(">>> 5 koz Mecburcu BEN - Ortak + Rakip konuştu");

    //------------------------------------------------
    // Son teklifi ortak verdi
    //------------------------------------------------

    if(auction.highestPlayer === auction.partner){

        console.log(">>> Son konuşan ORTAK");

        this.addDecisionLog("Son konuşan : ORTAK");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //------------------------------------------------
    // Son teklifi rakip verdi
    //------------------------------------------------

    console.log(">>> Son konuşan RAKİP");

    this.addDecisionLog("Son konuşan : RAKİP");

    const targetBid =
        auction.highestBid + 1;

    console.log("Rakibin İhalesi :", auction.highestBid);
    console.log("Söylemem Gereken :", targetBid);
    console.log("El Gücüm :", info.ownEstimate);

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

    console.log("Hedefe Uzaklığım :", need);

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    //--------------------------------
    // 5-5 dağılım kontrolü
    //--------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    if(lengths[0] === 5 && lengths[1] === 5){

        console.log(">>> 5-5 dağılım");

        this.addDecisionLog("5-5 Dağılım Bonusu");

        if(need < 2.2){

            console.log(">>> Hedefe yeterince yakın");

            this.addDecisionLog("Hedefe yeterince yakın.");
            this.addDecisionLog("KARAR : " + targetBid);

            return targetBid;

        }

        console.log(">>> Hedef çok uzak");

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    this.addDecisionLog("5-5 dağılım yok.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu ORTAĞIM
// Rakip konuşmadı
//------------------------------------------------

BatakAI.prototype.fn5_PartnerMandatory_NoOpponentBid = function(info){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu ORTAĞIM - Rakip konuşmadı");

    console.log(">>> 5 koz Mecburcu ORTAĞIM - Rakip konuşmadı fonksiyonuyum");

//--------------------------------
// Güçlü el kontrolü
//--------------------------------

if(info.ownEstimate < 7.8){

    console.log("Koz Rakipte Güç :", info.opponentEstimate);

    this.addDecisionLog(
        "Koz Rakipte Güç : " +
        info.opponentEstimate.toFixed(1)
    );

    if(info.opponentEstimate >= 4){

        console.log("Ortağıma iyi el açıyorum diye pas");

        this.addDecisionLog("Ortağıma iyi el açıyorum diye pas");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

}else{

    console.log("El çok güçlü, rakip koz gücü dikkate alınmadı.");

    this.addDecisionLog("El Gücü 7.8+, rakip koz gücü dikkate alınmadı.");

}

    //--------------------------------
    // Dağılım bonusu
    //--------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 5 && lengths[1] === 5){

        bonus = 0.3;

    }else if(lengths[0] === 5 && lengths[1] === 4){

        bonus = 0.2;

    }

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //--------------------------------
    // Bonus eklenmiş güç
    //--------------------------------

    const power =
        Number((info.ownEstimate + bonus).toFixed(1));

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

    if(power >= 6.1){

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

BatakAI.prototype.fn5_PartnerMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu ORTAĞIM - Rakip konuştu");

    console.log(">>> 5 koz Mecburcu ORTAĞIM - Rakip konuştu fonksiyonuyum");

    const targetBid =
        auction.highestBid + 1;

    console.log("Rakibin İhalesi :", auction.highestBid);
    console.log("Söylemem Gereken :", targetBid);
    console.log("El Gücüm :", info.ownEstimate);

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
    // Dağılım bonusu
    //--------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 5 && lengths[1] === 5)
        bonus = 0.3;
    else if(lengths[0] === 5 && lengths[1] === 4)
        bonus = 0.2;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //--------------------------------
    // Bonuslu güç
    //--------------------------------

    const totalPower =
        Number((info.ownEstimate + bonus).toFixed(1));

    console.log("Bonuslu Güç :", totalPower);

    this.addDecisionLog("Bonuslu Güç : " + totalPower);

    //--------------------------------
    // Hedefe uzaklık
    //--------------------------------

    const need =
        Number((targetBid - totalPower).toFixed(1));

    console.log("Hedefe Uzaklığım :", need);

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    //--------------------------------
    // Karar
    //--------------------------------

    if(need < 2.4){

        console.log(">>> Hedefe yeterince yakın");

        this.addDecisionLog("Hedefe yeterince yakın.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    console.log(">>> Hedef çok uzak");

    this.addDecisionLog("Hedef çok uzak.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu RAKİP
// Kimse konuşmadı
//------------------------------------------------

BatakAI.prototype.fn5_OpponentMandatory_NoBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Kimse konuşmadı");

    console.log(">>> 5 koz Mecburcu RAKİP - Kimse konuşmadı");

    //------------------------------------------------
    // Koz rakipte gücü çok yüksek
    //------------------------------------------------

    this.addDecisionLog("Rakip Koz Gücü : " + info.opponentEstimate);

    if(info.opponentEstimate >= 4.5){

        console.log(">>> Koz rakipte güç çok yüksek");

        this.addDecisionLog("Batırmaya bırakıyorum");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //--------------------------------
    // Dağılım bonusu
    //--------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 5 && lengths[1] === 5){

        bonus = 0.3;

    }else if(lengths[0] === 5 && lengths[1] === 4){

        bonus = 0.2;

    }

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım : " + lengths[0] + "-" + lengths[1]);
    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //--------------------------------
    // Bonuslu güç
    //--------------------------------

    const totalPower =
        Number((info.ownEstimate + bonus).toFixed(1));

    console.log("Toplam Güç :", totalPower);

    this.addDecisionLog("Toplam Güç : " + totalPower);

    //--------------------------------
    // Karar Tablosu
    //--------------------------------

    if(totalPower >= 13){

        this.addDecisionLog("13 eşiği aşıldı.");
        this.addDecisionLog("KARAR : 13");

        return 13;

    }

    if(totalPower >= 11.9){

        this.addDecisionLog("11.9 eşiği aşıldı.");
        this.addDecisionLog("KARAR : 12");

        return 12;

    }

    if(totalPower >= 10.8){

        this.addDecisionLog("10.8 eşiği aşıldı.");
        this.addDecisionLog("KARAR : 11");

        return 11;

    }

    if(totalPower >= 9.7){

        this.addDecisionLog("9.7 eşiği aşıldı.");
        this.addDecisionLog("KARAR : 10");

        return 10;

    }

    if(totalPower >= 8.6){

        this.addDecisionLog("8.6 eşiği aşıldı.");
        this.addDecisionLog("KARAR : 9");

        return 9;

    }

    if(totalPower >= 6.5){

        this.addDecisionLog("6.5 eşiği aşıldı.");
        this.addDecisionLog("KARAR : 8");

        return 8;

    }

    this.addDecisionLog("Hiçbir eşik aşılmadı.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu RAKİP
// Sadece Ortak konuştu
//------------------------------------------------

BatakAI.prototype.fn5_OpponentMandatory_PartnerBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Sadece Ortak konuştu");

    console.log(">>> 5 koz Mecburcu RAKİP - Ortak konuştu");

    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};


//------------------------------------------------
// Mecburcu RAKİP
// Sadece Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn5_OpponentMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Sadece Rakip konuştu");

    console.log(">>> 5 koz Mecburcu RAKİP - Sadece Rakip konuştu");

    this.addDecisionLog("AI12 Ortak Mecburcu fonksiyonuna yönlendirildi.");

    return this.fn5_PartnerMandatory_OpponentBid(
        info,
        context,
        auction
    );

};


//------------------------------------------------
// Mecburcu RAKİP
// Ortak + Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn5_OpponentMandatory_PartnerAndOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI12");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Ortak + Rakip konuştu");

    console.log(">>> 5 koz Mecburcu RAKİP - Ortak + Rakip konuştu");

    this.addDecisionLog("AI12 Ortak Mecburcu fonksiyonuna yönlendirildi.");

    return this.fn5_PartnerMandatory_OpponentBid(
        info,
        context,
        auction
    );

};