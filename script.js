let num = 1001;

function filtrer() {
    let mot = document.getElementById("rech").value.toLowerCase();
    let cat = document.getElementById("cat").value;
    let cartes = document.getElementsByClassName("voiture");
    let n = 0;
    for (let i = 0; i < cartes.length; i++) {
        let titre = cartes[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
        let c = cartes[i].getAttribute("data-cat");
        if (titre.indexOf(mot) !== -1 && (cat === "toutes" || c === cat)) {
            cartes[i].style.display = "inline-block";
            n++;
        } else {
            cartes[i].style.display = "none";
        }
    }
    document.getElementById("nbRes").innerText = "Résultats : " + n;
}

function choisir(modele, prix) {
    if (confirm("Réserver " + modele + " (" + prix + " DT/j) ?")) {
        window.location.href = "reservation.html";
    }
}

function infoZone(z) {
    let p = document.getElementById("zoneInfo");
    if (z === "moteur") p.innerText = "Moteur révisé avant chaque location.";
    else if (z === "habitacle") p.innerText = "Habitacle climatisé, 5 places.";
    else p.innerText = "Coffre spacieux avec roue de secours.";
}

function majProg() {
    let ids = ["nom", "prenom", "email", "mdp", "age"];
    let ok = 0;
    for (let i = 0; i < ids.length; i++) {
        if (document.getElementById(ids[i]).value !== "") ok++;
    }
    document.getElementById("prog").value = ok * 20;
}

function verifInscription() {
    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let email = document.getElementById("email").value;
    let mdp = document.getElementById("mdp").value;
    let age = Number(document.getElementById("age").value);
    let res = document.getElementById("resIns");
    if (nom === "" || prenom === "" || email.indexOf("@") === -1) {
        res.innerText = "Vérifiez le nom, le prénom et l'e-mail.";
        res.style.color = "red";
        return false;
    }
    if (isNaN(age) || age < 21 || age > 80) {
        res.innerText = "L'âge doit être entre 21 et 80 ans.";
        res.style.color = "red";
        return false;
    }
    if (mdp.length < 6) {
        res.innerText = "Le mot de passe doit avoir au moins 6 caractères.";
        res.style.color = "red";
        return false;
    }
    res.innerText = "Inscription réussie pour " + prenom + " " + nom + ".";
    res.style.color = "green";
    alert("Bienvenue " + prenom + " !");
    return false;
}

function verifConnexion() {
    let email = document.getElementById("emailC").value;
    let mdp = document.getElementById("mdpC").value;
    let res = document.getElementById("resCon");
    if (email.indexOf("@") === -1 || mdp.length < 6) {
        res.innerText = "E-mail ou mot de passe incorrect.";
        res.style.color = "red";
        return false;
    }
    res.innerText = "Connexion réussie : " + email;
    res.style.color = "green";
    return false;
}

function aideMdp() {
    let m = prompt("Entrez votre e-mail :");
    if (m && m.indexOf("@") !== -1) alert("Lien envoyé à " + m);
}

function prixVoiture(v) {
    if (v === "clio") return 90;
    if (v === "duster") return 145;
    return 190;
}

function estimer() {
    let v = document.getElementById("veh").value;
    let j = parseInt(document.getElementById("jours").value);
    if (isNaN(j) || j < 1) j = 1;
    let p = prixVoiture(v);
    if (document.getElementById("gps").checked) p = p + 15;
    if (document.getElementById("assur").checked) p = p + 25;
    document.getElementById("est").innerText = (p * j) + " DT";
}

function reserver() {
    let cli = document.getElementById("client").value;
    let v = document.getElementById("veh").value;
    let j = parseInt(document.getElementById("jours").value);
    let fac = document.getElementById("facture");
    if (cli === "" || isNaN(j) || j < 1) {
        fac.innerText = "Remplissez tous les champs.";
        fac.style.color = "red";
        return false;
    }
    let p = prixVoiture(v);
    if (document.getElementById("gps").checked) p = p + 15;
    if (document.getElementById("assur").checked) p = p + 25;
    let ht = p * j;
    let ttc = (ht * 1.19).toFixed(2);
    let code = "FAC-" + num;
    num++;
    fac.innerText = "Facture " + code + " - " + cli + " - Total TTC : " + ttc + " DT";
    fac.style.color = "green";
    let tr = document.createElement("tr");
    tr.innerHTML = "<td>" + code + "</td><td>" + cli + "</td><td>" + v + "</td><td>" + j + " j</td><td>" + ttc + " DT</td><td><button type='button' onclick='supprimerLigne(this)'>Supprimer</button></td>";
    document.getElementById("listeRes").appendChild(tr);
    return false;
}

function supprimerLigne(btn) {
    if (confirm("Annuler cette réservation ?")) {
        let tr = btn.parentNode.parentNode;
        tr.parentNode.removeChild(tr);
    }
}

function rendre() {
    let code = document.getElementById("codeRet").value;
    let retard = parseInt(document.getElementById("retard").value);
    let res = document.getElementById("resRet");
    if (isNaN(retard) || retard < 0) retard = 0;
    if (code === "") {
        res.innerText = "Entrez le numéro de facture.";
        res.style.color = "red";
        return false;
    }
    let etat = document.querySelector("input[name='etat']:checked").value;
    let frais = retard * 40;
    if (etat === "rayure") frais = frais + 120;
    if (etat === "dommage") frais = frais + 350;
    if (confirm("Confirmer le retour " + code + " (frais : " + frais + " DT) ?")) {
        res.innerText = "Retour validé pour " + code + " - Frais : " + frais + " DT.";
        res.style.color = "green";
    }
    return false;
}
