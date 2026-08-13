/* =====================================================
   AI-11
   6 KOZ İHALE MOTORU

   Sadece 6 koz eller için çalışır.
   7 ve üzeri kozlar ai09_trump7.js tarafından yönetilir.
===================================================== */

//------------------------------------------------
// Mecburcu BEN
// Herkes PAS
//------------------------------------------------

BatakAI.prototype.fn6_MeMandatory_AllPassed = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Herkes PAS");

    console.log(">>> 6 koz Herkes PAS");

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

BatakAI.prototype.fn6_MeMandatory_PartnerBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Sadece Ortak konuştu");

    console.log(">>> 6 koz Mecburcu BEN - Ortak konuştu fonksiyonuyum");

    const partnerBid =
        auction.partnerBid;

    const targetBid =
        partnerBid + 1;

    console.log("Ortağın İhalesi :", partnerBid);
    console.log("Söylemem Gereken :", targetBid);

    this.addDecisionLog("Ortağın İhalesi : " + partnerBid);
    this.addDecisionLog("Söylemem Gereken : " + targetBid);

//------------------------------------------------
// Dağılım bonusu
//------------------------------------------------

const lengths =
    Object.values(info.lengths).sort((a,b)=>b-a);

let bonus = 0;

if(lengths[0] === 6 && lengths[1] === 4)
    bonus = 0.2;
else if(lengths[0] === 6 && lengths[1] === 5)
    bonus = 0.4;
else if(lengths[0] === 6 && lengths[1] === 6)
    bonus = 0.6;

console.log("Dağılım Bonusu :", bonus);

this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

//------------------------------------------------
// Bonuslu Güç
//------------------------------------------------

const totalPower =
    Number((info.ownEstimate + bonus).toFixed(1));

console.log("Bonuslu Güç :", totalPower);

this.addDecisionLog("Bonuslu Güç : " + totalPower);

//------------------------------------------------
// Hedefe uzaklık
//------------------------------------------------

const need =
    Number((targetBid - totalPower).toFixed(1));

console.log("Hedefe Uzaklığım :", need);

this.addDecisionLog("Hedefe Uzaklık : " + need);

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

    //--------------------------------
    // Koz rakipte güce göre karar
    //--------------------------------

    console.log("Koz Rakipte Güç :", info.opponentEstimate);

    this.addDecisionLog("Koz Rakipte Güç : " + info.opponentEstimate.toFixed(1));

    if(info.opponentEstimate < 2.9){

        console.log(">>> Koz rakipte güç düşük");

        this.addDecisionLog("Koz rakipte güç düşük.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    console.log(">>> Koz rakipte güç yüksek");

    this.addDecisionLog("Sana El Açıyorum");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};

//------------------------------------------------
// Mecburcu BEN
// Sadece Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn6_MeMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Sadece Rakip konuştu");

    console.log(">>> 6 koz Mecburcu BEN - Sadece Rakip konuştu fonksiyonuyum");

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
    // Hedefe yakın
    //--------------------------------

    if(need < 1.9){

        this.addDecisionLog("Hedefe yeterince yakın.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    //--------------------------------
    // Çok uzak
    //--------------------------------

    if(need > 2.3){

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //------------------------------------------------
    // Dağılım bonusu
    //------------------------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 6 && lengths[1] === 4)
        bonus = 0.2;
    else if(lengths[0] === 6 && lengths[1] === 5)
        bonus = 0.3;
    else if(lengths[0] === 6 && lengths[1] === 6)
        bonus = 0.4;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //--------------------------------
    // Ortak katkısı + bonus
    //--------------------------------

    const totalPower =
        Number((info.ownEstimate + 1.9 + bonus).toFixed(1));

    console.log("Toplam Tahmini Güç :", totalPower);

    this.addDecisionLog("Toplam Tahmini Güç : " + totalPower);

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
// Mecburcu BEN
// Ortak + Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn6_MeMandatory_PartnerAndOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu BEN - Ortak + Rakip konuştu");

    console.log(">>> 6 koz Mecburcu BEN - Ortak + Rakip konuştu fonksiyonuyum");

    //--------------------------------
    // Son teklifi ortak verdi
    //--------------------------------

    if(auction.highestPlayer === auction.partner){

        console.log(">>> 6 koz Mecburcu BEN - Ortak + Rakip konuştu, Son konuşan ORTAK fonksiyonuyum");

        this.addDecisionLog("Son konuşan : ORTAK");
        this.addDecisionLog("AI11 Partner fonksiyonuna yönlendirildi.");

        return this.fn6_MeMandatory_PartnerBid(
            info,
            context,
            auction
        );

    }

    //--------------------------------
    // Son teklifi rakip verdi
    //--------------------------------

    console.log(">>> 6 koz Mecburcu BEN - Ortak + Rakip konuştu Son konuşan RAKİP fonksiyonuyum");

    this.addDecisionLog("Son konuşan : RAKİP");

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

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    //--------------------------------
    // Hedefe yakın
    //--------------------------------

    if(need < 2.3){

        this.addDecisionLog("Hedefe yeterince yakın.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    //--------------------------------
    // Çok uzak
    //--------------------------------

    if(need > 2.7){

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //------------------------------------------------
    // Dağılım bonusu
    //------------------------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 6 && lengths[1] === 4)
        bonus = 0.2;
    else if(lengths[0] === 6 && lengths[1] === 5)
        bonus = 0.3;
    else if(lengths[0] === 6 && lengths[1] === 6)
        bonus = 0.4;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //--------------------------------
    // Ortak katkısı + bonus
    //--------------------------------

    const totalPower =
        Number((info.ownEstimate + 2.3 + bonus).toFixed(1));

    console.log("Toplam Tahmini Güç :", totalPower);

    this.addDecisionLog("Toplam Tahmini Güç : " + totalPower);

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

BatakAI.prototype.fn6_PartnerMandatory_NoOpponentBid = function(info){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu ORTAĞIM - Rakip konuşmadı");

    console.log(">>> 6 koz Mecburcu ORTAĞIM - Rakip konuşmadı fonksiyonuyum");

    //------------------------------------------------
    // Dağılım bonusu
    //------------------------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 6 && lengths[1] === 4)
        bonus = 0.2;
    else if(lengths[0] === 6 && lengths[1] === 5)
        bonus = 0.4;
    else if(lengths[0] === 6 && lengths[1] === 6)
        bonus = 0.6;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //------------------------------------------------
    // Bonus eklenmiş güç
    //------------------------------------------------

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

    if(power >= 9.7){

        this.addDecisionLog("KARAR : 10");

        return 10;

    }

    if(power >= 8.6){

        this.addDecisionLog("KARAR : 9");

        return 9;

    }

    if(power >= 5.5){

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

BatakAI.prototype.fn6_PartnerMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu ORTAĞIM - Rakip konuştu");

    console.log(">>> 6 koz Mecburcu ORTAĞIM - Rakip konuştu fonksiyonuyum");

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

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    //--------------------------------
    // Hedefe yakın
    //--------------------------------

    if(need < 1.9){

        this.addDecisionLog("Hedefe yeterince yakın.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    //--------------------------------
    // Çok uzak
    //--------------------------------

    if(need > 2.3){

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //------------------------------------------------
    // Dağılım bonusu
    //------------------------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 6 && lengths[1] === 4)
        bonus = 0.2;
    else if(lengths[0] === 6 && lengths[1] === 5)
        bonus = 0.3;
    else if(lengths[0] === 6 && lengths[1] === 6)
        bonus = 0.4;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //--------------------------------
    // Ortak katkısı + bonus
    //--------------------------------

    const totalPower =
        Number((info.ownEstimate + 1.9 + bonus).toFixed(1));

    console.log("Toplam Tahmini Güç :", totalPower);

    this.addDecisionLog("Toplam Tahmini Güç : " + totalPower);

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
// Mecburcu RAKİP
// Kimse konuşmadı
//------------------------------------------------

BatakAI.prototype.fn6_OpponentMandatory_NoBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Kimse konuşmadı");

    console.log(">>> 6 koz Mecburcu RAKİP - Kimse konuşmadı");

    //------------------------------------------------
    // Koz rakipte gücü çok yüksek
    //------------------------------------------------

    if(info.opponentEstimate >= 4.5){

        console.log(">>> Koz rakipte güç çok yüksek");

        this.addDecisionLog("Koz Rakipte Güç : " + info.opponentEstimate.toFixed(1));
        this.addDecisionLog("Koz rakipte güç çok yüksek.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //------------------------------------------------
    // Dağılım bonusu
    //------------------------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 6 && lengths[1] === 4)
        bonus = 0.2;
    else if(lengths[0] === 6 && lengths[1] === 5)
        bonus = 0.3;
    else if(lengths[0] === 6 && lengths[1] === 6)
        bonus = 0.4;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //------------------------------------------------
    // Bonus eklenmiş güç
    //------------------------------------------------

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

    if(power >= 9.7){

        this.addDecisionLog("KARAR : 10");

        return 10;

    }

    if(power >= 8.6){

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
// Mecburcu RAKİP
// Sadece Ortak konuştu
//------------------------------------------------

BatakAI.prototype.fn6_OpponentMandatory_PartnerBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Sadece Ortak konuştu");

    console.log(">>> 6 koz Mecburcu RAKİP - Ortak konuştu");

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
    // El hedefi en az 1 ihale geçiyor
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
    // 1 ile 2 arasında
    //--------------------------------

    const outsideTrump =
        Number((info.ownEstimate - info.trumpValue).toFixed(1));

    console.log("Toplam Güç :", info.ownEstimate);
    console.log("Koz Gücü :", info.trumpValue);
    console.log("Koz Hariç Güç :", outsideTrump);

    this.addDecisionLog("Toplam Güç : " + info.ownEstimate.toFixed(1));
    this.addDecisionLog("Koz Gücü : " + info.trumpValue.toFixed(1));
    this.addDecisionLog("Koz Hariç Güç : " + outsideTrump.toFixed(1));

    //--------------------------------
    // Koz hariç güce göre karar
    //--------------------------------

    if(outsideTrump < 1.9){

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

BatakAI.prototype.fn6_OpponentMandatory_OpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Sadece Rakip konuştu");

    console.log(">>> 6 koz Mecburcu RAKİP - Sadece Rakip konuştu");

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
    // Hedefe uzaklık
    //--------------------------------

    const need =
        Number((targetBid - info.ownEstimate).toFixed(1));

    console.log("Hedefe Uzaklığım :", need);

    this.addDecisionLog("Hedefe Uzaklık : " + need);

    //--------------------------------
    // Hedefe yakın
    //--------------------------------

    if(need < 1.9){

        console.log(">>> Hedefe yakın, targetBid söyleniyor");

        this.addDecisionLog("Hedefe yeterince yakın.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    //--------------------------------
    // Çok uzak
    //--------------------------------

    if(need > 2.3){

        console.log(">>> Hedef çok uzak, PASS");

        this.addDecisionLog("Hedef çok uzak.");
        this.addDecisionLog("KARAR : PASS");

        return "PASS";

    }

    //------------------------------------------------
    // Dağılım bonusu
    //------------------------------------------------

    const lengths =
        Object.values(info.lengths).sort((a,b)=>b-a);

    let bonus = 0;

    if(lengths[0] === 6 && lengths[1] === 4)
        bonus = 0.2;
    else if(lengths[0] === 6 && lengths[1] === 5)
        bonus = 0.3;
    else if(lengths[0] === 6 && lengths[1] === 6)
        bonus = 0.4;

    console.log("Dağılım Bonusu :", bonus);

    this.addDecisionLog("Dağılım Bonusu : +" + bonus.toFixed(1));

    //--------------------------------
    // Ortak katkısı + bonus
    //--------------------------------

    const totalPower =
        Number((info.ownEstimate + 1.9 + bonus).toFixed(1));

    console.log("Ortak Katkısı :", 1.9);
    console.log("Toplam Tahmini Güç :", totalPower);

    this.addDecisionLog("Ortak Katkısı : 1.9");
    this.addDecisionLog("Toplam Tahmini Güç : " + totalPower);

    //--------------------------------
    // Bonus yeterli mi?
    //--------------------------------

    if(totalPower >= targetBid){

        console.log(">>> Bonus ile hedefe ulaşıldı");

        this.addDecisionLog("Bonus ile hedefe ulaşıldı.");
        this.addDecisionLog("KARAR : " + targetBid);

        return targetBid;

    }

    console.log(">>> Bonus yetmedi, PASS");

    this.addDecisionLog("Bonus yetmedi.");
    this.addDecisionLog("KARAR : PASS");

    return "PASS";

};


//------------------------------------------------
// Mecburcu RAKİP
// Ortak + Rakip konuştu
//------------------------------------------------

BatakAI.prototype.fn6_OpponentMandatory_PartnerAndOpponentBid = function(info, context, auction){

    this.clearDecisionLog();

    this.addDecisionLog("Motor : AI11");
    this.addDecisionLog("Senaryo : Mecburcu RAKİP - Ortak + Rakip konuştu");
    this.addDecisionLog("AI11 Mecburcu BEN fonksiyonuna yönlendirildi.");

    console.log(">>> 6 koz Mecburcu RAKİP - Ortak + Rakip konuştu");

    return this.fn6_MeMandatory_PartnerAndOpponentBid(
        info,
        context,
        auction
    );

};