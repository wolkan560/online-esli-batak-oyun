/* =====================================================
   AI-05
   Tahmini El Hesabı
===================================================== */

BatakAI.prototype.estimateTricks = function(hand, opponent = false){


if(opponent){

    const suitCounts = { H:0, S:0, D:0, C:0 };

    hand.forEach(card=>{
        suitCounts[card.suit]++;
    });

    if(
        suitCounts.H >= 7 ||
        suitCounts.S >= 7 ||
        suitCounts.D >= 7 ||
        suitCounts.C >= 7
    ){

        return{
            total:0,
            suits:{
                H:{value:0,combo:"",length:suitCounts.H},
                S:{value:0,combo:"",length:suitCounts.S},
                D:{value:0,combo:"",length:suitCounts.D},
                C:{value:0,combo:"",length:suitCounts.C}
            }
        };

    }

}


    //-------------------------------------------------
    // Renk analizi
    //-------------------------------------------------

    const suits = {

        H: [],
        S: [],
        D: [],
        C: []

    };

    hand.forEach(card=>{

        suits[card.suit].push(card);

    });

    //-------------------------------------------------
    // Toplam Tahmini El
    //-------------------------------------------------

    let tricks = 0;

    const suitValues = {

        H:{ value:0, combo:"", length:0 },
        S:{ value:0, combo:"", length:0 },
        D:{ value:0, combo:"", length:0 },
        C:{ value:0, combo:"", length:0 }

    };

    //-------------------------------------------------
    // 4 rengi hesapla
    //-------------------------------------------------

    ["H","S","D","C"].forEach(suit=>{

        const cards = suits[suit];

        if(cards.length===0)
            return;

        const combo = this.getTrumpCombo(cards);

        const value = opponent
            ? this.getOpponentSuitValue(cards.length, combo)
            : this.getSuitValue(cards.length, combo);

        suitValues[suit] = {

            value: value,
            combo: combo,
            length: cards.length

        };

        tricks += value;

    });

    //-------------------------------------------------
    // Sonuç
    //-------------------------------------------------

    return{

        total: tricks,

        suits: suitValues

    };

};

BatakAI.prototype.getTrumpCombo = function(cards){

    const ranks = cards.map(c=>c.rank);

    const hasA = ranks.includes("A");
    const hasK = ranks.includes("K");
    const hasQ = ranks.includes("Q");
    const hasJ = ranks.includes("J");
    const has10 = ranks.includes("10");

    if(hasA && hasK && hasQ && hasJ && has10) return "AKQJ10";

    if(hasA && hasK && hasQ && hasJ) return "AKQJ";

    if(hasA && hasK && hasQ && has10) return "AKQ10";

    if(hasA && hasK && hasJ && has10) return "AKJ10";

    if(hasA && hasQ && hasJ && has10) return "AQJ10";

    if(hasK && hasQ && hasJ && has10) return "KQJ10";

    if(hasA && hasK && hasQ) return "AKQ";

    if(hasA && hasK && hasJ) return "AKJ";

    if(hasA && hasQ && hasJ) return "AQJ";

    if(hasK && hasQ && hasJ) return "KQJ";

    if(hasA && hasK && has10) return "AK10";

    if(hasA && hasQ && has10) return "AQ10";

    if(hasA && hasJ && has10) return "AJ10";

    if(hasK && hasQ && has10) return "KQ10";

    if(hasK && hasJ && has10) return "KJ10";

    if(hasQ && hasJ && has10) return "QJ10";

    if(hasA && hasK) return "AK";

    if(hasA && hasQ) return "AQ";

    if(hasA && hasJ) return "AJ";

    if(hasA && has10) return "A10";

    if(hasK && hasQ) return "KQ";

    if(hasK && hasJ) return "KJ";

    if(hasK && has10) return "K10";

    if(hasQ && hasJ) return "QJ";

    if(hasQ && has10) return "Q10";

    if(hasJ && has10) return "J10";

    if(hasA) return "A";

    if(hasK) return "K";

    if(hasQ) return "Q";

    if(hasJ) return "J";

    if(has10) return "10";

    return "NONE";

};



/* =====================================================
   AI-05
   Koz Bende Eli
===================================================== */

BatakAI.prototype.getSuitValue = function(length, combo){

    const table = SUIT_VALUE_TABLE[length];

    if(!table)
        return 0;

    return table[combo] ?? table.NONE ?? 0;

};

/* =====================================================
   AI-05
   Koz Rakipte Eli
===================================================== */

BatakAI.prototype.getOpponentSuitValue = function(length, combo){

    const table = OPPONENT_SUIT_VALUE_TABLE[length];

    if(!table)
        return 0;

    return table[combo] ?? table.NONE ?? 0;

};


/* =====================================================
   AI-05
   Koz Güveni
===================================================== */

BatakAI.prototype.getTrumpConfidence = function(length, combo){

    const table = TRUMP_CONFIDENCE_TABLE[length];

    if(!table)
        return 0;

    if(table[combo] !== undefined)
        return table[combo];

    if(table.NONE !== undefined)
        return table.NONE;

    return 0;

};
