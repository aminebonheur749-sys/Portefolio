<?php
// Démarrer la session UNIQUEMENT si elle n'existe pas déjà
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$conn = new mysqli("localhost", "root", "", "amine_bonheur_db");

if ($conn->connect_error) {
    die("Erreur de connexion à la base de données");
}
