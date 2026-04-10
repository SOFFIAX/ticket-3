function calculateFinalPrice() {
    const purchaseAmount = Number(document.getElementById("purchaseAmount").value
    );
    const hasCoupon = document.getElementById("hasCoupon").checked;

    let finalPrice = purchaseAmount;

    if (purchaseAmount > 100) {
        finalPrice -= purchaseAmount * 0.20;

        if (hasCoupon) {
            finalPrice -= purchaseAmount * 0.05;
        }

    } else if (purchaseAmount > 50) {
        finalPrice -= purchaseAmount * 0.10;

        if (hasCoupon) {
            finalPrice -= purchaseAmount * 0.05;
        }

    } else {
        if (hasCoupon) {
            finalPrice -= purchaseAmount * 0.05;
        }
    }

    document.getElementById("finalPrice").textContent = "Precio final: $" + finalPrice.toFixed(2);
}