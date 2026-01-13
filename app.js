                //button//

const button = document.getElementById("refreshBtn");
const option = document.getElementById("coinSelect");

button.addEventListener("click",loadPrice(){
    const selectedCoin = option.value ;
    loadPrice(selectedCoin);
    console.log("Loding"+ selectedCoin + "price");
    
});


