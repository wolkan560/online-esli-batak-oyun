/* =====================================================
   AI-06
   Eli Sınıflandır
===================================================== */

BatakAI.prototype.classifyHand = function(state, player){

    const hand = state.hands[player];

    const own = this.estimateTricks(hand);
    const opp = this.estimateTricks(hand, true);

    //------------------------------------------------
    // Renk uzunlukları
    //------------------------------------------------

    const lengths = {
        H:0,
        S:0,
        D:0,
        C:0
    };

    hand.forEach(card=>{

        lengths[card.suit]++;

    });

    //------------------------------------------------
    // En uzun renk
    //------------------------------------------------

    let longestSuit = "H";
    let longestLength = lengths.H;

    ["S","D","C"].forEach(s=>{

        if(lengths[s] > longestLength){

            longestSuit = s;
            longestLength = lengths[s];

        }

    });

    //------------------------------------------------
    // Koz güveni
    //------------------------------------------------

    const trump = own.suits[longestSuit];

    const trumpConfidence =
        this.getTrumpConfidence(
            trump.length,
            trump.combo
        );

    //------------------------------------------------


return{

    ownEstimate : Number(own.total.toFixed(1)),

    opponentEstimate : Number(opp.total.toFixed(1)),

    longestSuit,

    longestLength,

    trumpValue : Number(trump.value.toFixed(1)),

    trumpConfidence : Number(trumpConfidence.toFixed(1)),

    trumpCombo : trump.combo,

    hasAKQJ :
        trump.combo === "AKQJ" ||
        trump.combo === "AKQJ10",

    //--------------------------------
    // Renk Güçleri
    //--------------------------------

    suitValues : {

        H : Number(own.suits.H.value.toFixed(1)),
        S : Number(own.suits.S.value.toFixed(1)),
        D : Number(own.suits.D.value.toFixed(1)),
        C : Number(own.suits.C.value.toFixed(1))

    },

    sevenPlus : longestLength >= 7,

    sixPlus : longestLength >= 6,

    fivePlus : longestLength >= 5,

    distribution :
        `${lengths.H}-${lengths.S}-${lengths.D}-${lengths.C}`,

    lengths

};

};