import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
    "https://ovulatvsgjkzgtcbhmpx.supabase.co",
    "sb_publishable_l6D8qrTBl9WezeYQ1KC5DQ_gAcQNhZF"
);
const form = document.getElementById("formReserve");
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const { error } = await supabase
        .from("reservation")
        .insert({
            nom: document.getElementById("nom").value.trim(),
            tel: document.getElementById("tel").value.trim(),
            email: document.getElementById("email").value.trim(),
            date_reservation: document.getElementById("date_reservation").value.trim(),
            heure: document.getElementById("heure").value.trim(),
            nombre: Number(document.getElementById("nombre").value)
        });
    if (error) {
        alert("Erreur : " + error.message);
    } else {
        alert("Reservation enregistrée !");
        form.reset();
    }
});