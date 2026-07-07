import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const supabase = createClient(
    "https://ovulatvsgjkzgtcbhmpx.supabase.co",
    "sb_publishable_l6D8qrTBl9WezeYQ1KC5DQ_gAcQNhZF"
);
const form = document.querySelector(".formulaire");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { error } = await supabase
        .from("commentaire")
        .insert({
            email: document.getElementById("email").value.trim(),
            messages: document.getElementById("message").value.trim()
        });
    if (error) {
        alert("Erreur : " + error.message);
    } else {
        alert("Commentaire envoyé !");
        form.reset();
    }
});