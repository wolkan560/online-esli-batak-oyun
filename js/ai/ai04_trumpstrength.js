/* =====================================================
   AI-00
   OYUN BAĞLAMI OKUYUCU (GAME CONTEXT)

   Amaç:
   AI'nin karar vermesi için gerekli oyun
   bağlamını tek yerde toplar.

   Bu fonksiyon;

   • Ben kimim?
   • Ortağım kim?
   • Sol ve sağ rakip kim?
   • Mecburcu kim?
   • Mecburcu ben miyim?
   • Mecburcu ortağım mı?
   • Mecburcu rakiplerden biri mi?
   • Takımım hangisi?
   • Rakip takım hangisi?
   • Kendi takım puanım
   • Rakip takım puanı

   bilgilerini hesaplayıp tek bir obje olarak döndürür.

===================================================== */

BatakAI.prototype.readGameContext = function(state, player){

    const partner = (player + 2) % 4;
    const left    = (player + 3) % 4;
    const right   = (player + 1) % 4;

const mandatory =
    state.bid.mandatoryPlayer;

    //------------------------------------------
    // Takımlar
    //------------------------------------------

const myTeam =
    (player === 0 || player === 2) ? "A" : "B";

const opponentTeam =
    myTeam === "A" ? "B" : "A";

    return {

        //------------------------------------------
        // Oyuncular
        //------------------------------------------

        me: player,
        partner,
        left,
        right,

        //------------------------------------------
        // Skor
        //------------------------------------------

        myScore:
            state.matchScore[myTeam],

        opponentScore:
            state.matchScore[opponentTeam],

        //------------------------------------------
        // Mecburcu
        //------------------------------------------

        mandatoryPlayer: mandatory,

        amIMandatory:
            mandatory === player,

        partnerMandatory:
            mandatory === partner,

        leftMandatory:
            mandatory === left,

        rightMandatory:
            mandatory === right,

        opponentMandatory:
            mandatory === left ||
            mandatory === right

    };

};