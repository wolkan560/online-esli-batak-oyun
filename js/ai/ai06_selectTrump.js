/* =====================================================
   AI-06
   Koz Seç
===================================================== */

BatakAI.prototype.selectTrump = function(state, player){

    const hand = state.hands[player];

    const estimate = this.estimateTricks(hand);

    const lengths = {
        H:0,
        S:0,
        D:0,
        C:0
    };

    hand.forEach(card=>{
        lengths[card.suit]++;
    });

    //--------------------------------
    // En uzun uzunluk
    //--------------------------------

    const maxLength =
        Math.max(...Object.values(lengths));

    //--------------------------------
    // Aynı uzunluktaki renkler
    //--------------------------------

    const candidates =
        Object.keys(lengths)
            .filter(s => lengths[s] === maxLength);

    //--------------------------------
    // Tek aday
    //--------------------------------

    if(candidates.length === 1){

        return candidates[0];

    }

    //--------------------------------
    // Gücü en yüksek rengi bul
    //--------------------------------

    let bestSuit = candidates[0];
    let bestValue = estimate.suits[bestSuit].value;

    for(const suit of candidates){

        const value =
            estimate.suits[suit].value;

        if(value > bestValue){

            bestSuit = suit;
            bestValue = value;

        }

    }

    //--------------------------------
    // Aynı güce sahip renkler
    //--------------------------------

    const equalBest =
        candidates.filter(s =>
            estimate.suits[s].value === bestValue
        );

    //--------------------------------
    // Tek kazanan
    //--------------------------------

    if(equalBest.length === 1){

        return bestSuit;

    }

    //--------------------------------
    // Tam eşitse rastgele
    //--------------------------------

    return equalBest[
        Math.floor(Math.random()*equalBest.length)
    ];

};