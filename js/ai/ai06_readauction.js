/* =====================================================
   AI-06
   İhale Bilgilerini Oku
===================================================== */

BatakAI.prototype.readAuction = function(state, player){

    const partner = (player + 2) % 4;
    const left    = (player + 3) % 4;
    const right   = (player + 1) % 4;

    const bids = state.bid.bids;

    let highestBid = 0;
    let highestPlayer = -1;

    for(let i=0;i<4;i++){

        if(typeof bids[i] === "number" && bids[i] > highestBid){

            highestBid = bids[i];
            highestPlayer = i;

        }

    }

    return {

        //--------------------------------
        // İhaleler
        //--------------------------------

        myBid      : bids[player],
        partnerBid : bids[partner],
        leftBid    : bids[left],
        rightBid   : bids[right],

        highestBid,
        highestPlayer,

        //--------------------------------
        // Oyuncular
        //--------------------------------

        partner,
        left,
        right,

        //--------------------------------
        // İhale Durumu
        //--------------------------------

        passCount :
            state.bid.passed.filter(x => x).length

    };

};
