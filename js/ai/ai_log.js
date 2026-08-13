BatakAI.prototype.saveAILog = function(state){

    let log = "";

    log += "=============================================\n";
    log += "          BATAK AI ANALİZ RAPORU\n";
    log += "=============================================\n\n";

    const names = [
        "Kuzey",
        "Doğu",
        "Güney",
        "Batı"
    ];

    //------------------------------------------------
    // İhaleler
    //------------------------------------------------

    log += "İhaleler\n";
    log += "-----------------------------\n";

    for(let i=0;i<4;i++){

        let bid = state.bid.bids[i];

        if(bid === null)
            bid = "-";

        log += names[i].padEnd(6," ") + " : " + bid + "\n";

    }

    log += "\n";

    log += "En Yüksek Teklif : ";

    log += state.bid.currentBid ?? "-";

    log += "\n";

    log += "Kazanan : ";

    if(state.bid.winner !== null){

        log += names[state.bid.winner];

    }else{

        log += "-";

    }

    log += "\n";

    log += "\n";

    //------------------------------------------------
    // Oyuncu Analizi
    //------------------------------------------------

    for(let p=0;p<4;p++){

        const info = this.classifyHand(state,p);

        log += "---------------------------------------------\n";
        log += names[p] + "\n";
        log += "---------------------------------------------\n";

        log += "Tahmini El      : " + info.ownEstimate.toFixed(1) + "\n";
        log += "Rakip Koz Puanı : " + info.opponentEstimate.toFixed(1) + "\n";
        log += "En Uzun Renk    : " + info.longestSuit + "\n";
        log += "Uzunluk         : " + info.longestLength + "\n";
        log += "Koz Güveni      : " + info.trumpConfidence.toFixed(1) + "\n";
        log += "Dağılım         : " + info.distribution + "\n\n";

    }

    const blob = new Blob([log],{type:"text/plain"});

    const a=document.createElement("a");

    a.href=URL.createObjectURL(blob);

    const now=new Date();

    a.download=
        "AI_LOG_"+
        now.getFullYear()+"-"+
        String(now.getMonth()+1).padStart(2,"0")+"-"+
        String(now.getDate()).padStart(2,"0")+"_"+
        String(now.getHours()).padStart(2,"0")+"-"+
        String(now.getMinutes()).padStart(2,"0")+"-"+
        String(now.getSeconds()).padStart(2,"0")+
        ".txt";

    a.click();

    URL.revokeObjectURL(a.href);

};