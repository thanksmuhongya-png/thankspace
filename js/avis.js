import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
    "https://ovulatvsgjkzgtcbhmpx.supabase.co",
    "sb_publishable_l6D8qrTBl9WezeYQ1KC5DQ_gAcQNhZF"
);

// const SUPABASE_URL = "https://ovulatvsgjkzgtcbhmpx.supabase.co";
// const SUPABASE_KEY = "sb_publishable_l6D8qrTBl9WezeYQ1KC5DQ_gAcQNhZF";


const form = document.getElementById("formAvis");
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const { error } =  await supabase
        .from("avis_temoignage")
        .insert({
            nom: document.getElementById("nom").value.trim(),
            email: document.getElementById("email").value.trim(),
            note: document.getElementById("note").value,
            message: document.getElementById("message").value.trim()
        });
    if (error) {
        alert("Erreur : " + error.message);
    } else {
        alert("Avis ou Temoignage enregistrée !");
        form.reset();
    }
});
async function chargerAvis() {
    const { data, error } = await supabase
        .from("avis_temoignage")
        .select("*")
        .order("created_at", { ascending: false })
    if (error) {
        console.log(error);
        return;
    }
    const liste = document.getElementById("temoignage");
    data.forEach(temoignage => {
        liste.innerHTML += `
            <div class="milieu">
                <p>${temoignage.message}</p>
                <h3>${"⭐".repeat(temoignage.note)} ${temoignage.nom}</h3>
                <h3>${temoignage.email}</h3>
            </div>
        `;
    });
}
chargerAvis();